// Маска для российского номера: +7 (999) 123-45-67
// prev нужен, чтобы Backspace мог удалить символ маски "(", ")", "-", пробел
export function formatPhone(input: string, prev = ""): string {
  let digits = input.replace(/\D/g, "");

  // удалили только символ маски, цифры те же — удаляем последнюю цифру
  if (
    prev &&
    input.length < prev.length &&
    digits === prev.replace(/\D/g, "")
  ) {
    digits = digits.slice(0, -1);
  }

  if (!digits) return "";

  if (digits[0] === "8")
    digits = "7" + digits.slice(1); // 8 → +7
  else if (digits[0] !== "7") digits = "7" + digits; // 9xx... → +7 9xx...

  const d = digits.slice(1, 11); // 10 цифр после кода страны

  let result = "+7";
  if (d.length > 0) result += " (" + d.slice(0, 3);
  if (d.length > 3) result += ") " + d.slice(3, 6);
  if (d.length > 6) result += "-" + d.slice(6, 8);
  if (d.length > 8) result += "-" + d.slice(8, 10);

  return result;
}
