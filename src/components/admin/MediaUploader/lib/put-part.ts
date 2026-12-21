// XHR вместо fetch: только он отдаёт прогресс отправки
function send(url: string, body: Blob, onProgress: (loaded: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);

    xhr.upload.onprogress = (event) => onProgress(event.loaded);
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new Error(`Хранилище ответило ${xhr.status}`));
    xhr.onerror = () =>
      reject(new Error("Нет связи с хранилищем (проверьте CORS бакета)"));

    xhr.send(body);
  });
}

// при обрыве связи повторяется только одна часть, а не весь файл
export async function putPart(
  url: string,
  body: Blob,
  onProgress: (loaded: number) => void,
  attempts = 3,
) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await send(url, body, onProgress);
    } catch (error) {
      if (attempt >= attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
    }
  }
}
