import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
const supabase = import.meta.env.MODE !== "github-pages" && supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;
const storageKey = "diary";
const diaryColumns = "id,date,content,emotionId";

function readLocalDiary() {
  const rawData = localStorage.getItem(storageKey);
  if (rawData === null) return [];

  const data = JSON.parse(rawData);
  if (!Array.isArray(data)) throw new Error("Invalid diary data");
  return data;
}

function writeLocalDiary(data) {
  localStorage.setItem(storageKey, JSON.stringify(data));
}

function toDiary(row) {
  return { ...row, date: new Date(row.date).getTime() };
}

function toRow(diary) {
  return { ...diary, date: new Date(diary.date).toISOString() };
}

export async function loadDiaries() {
  if (!supabase) return readLocalDiary();

  const { data } = await supabase
    .from("diary")
    .select(diaryColumns)
    .order("id", { ascending: false })
    .throwOnError();
  return data.map(toDiary);
}

export async function createDiary(diary) {
  if (!supabase) {
    const diaries = readLocalDiary();
    const nextId = diaries.reduce(
      (id, entry) => Math.max(id, Number(entry.id) + 1 || 0),
      0,
    );
    const entry = { ...diary, id: nextId };
    writeLocalDiary([entry, ...diaries]);
    return entry;
  }

  const { data } = await supabase
    .from("diary")
    .insert(toRow(diary))
    .select(diaryColumns)
    .single()
    .throwOnError();
  return toDiary(data);
}

export async function updateDiary(id, diary) {
  if (!supabase) {
    const diaries = readLocalDiary();
    const index = diaries.findIndex((item) => String(item.id) === String(id));
    if (index === -1) throw new Error("Diary entry was not found");

    const entry = { ...diary, id: diaries[index].id };
    diaries[index] = entry;
    writeLocalDiary(diaries);
    return entry;
  }

  const { data } = await supabase
    .from("diary")
    .update(toRow(diary))
    .eq("id", id)
    .select(diaryColumns)
    .single()
    .throwOnError();
  return toDiary(data);
}

export async function deleteDiary(id) {
  if (!supabase) {
    writeLocalDiary(readLocalDiary().filter((item) => String(item.id) !== String(id)));
    return;
  }

  await supabase
    .from("diary")
    .delete()
    .eq("id", id)
    .select("id")
    .single()
    .throwOnError();
}
