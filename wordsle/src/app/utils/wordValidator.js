export async function isValidEnglishWord(word) {
  const cleanWord = word?.trim().toLowerCase();
  if (!cleanWord) return false;

  try {
    const response = await fetch(
      `https://dictionaryapi.dev{encodeURIComponent(cleanWord)}`
    );
    return response.ok;
  } catch (error) {
    console.error('Dictionary API error:', error);
    return false;
  }
}
