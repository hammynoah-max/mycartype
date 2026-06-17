import { toPng } from "html-to-image";

export function createSafeFileName(name: string) {
  const safeName = name
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 48);

  return `MyCarType-${safeName || "result"}.png`;
}

export async function downloadStoryCard(node: HTMLElement, fileName: string) {
  const dataUrl = await toPng(node, {
    width: 1080,
    height: 1920,
    pixelRatio: 1,
    cacheBust: true,
    backgroundColor: "#f5f5f7",
    style: {
      transform: "scale(1)",
      transformOrigin: "top left",
      width: "1080px",
      height: "1920px",
    },
  });

  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  link.click();
}

export async function copyCurrentLink() {
  const url = window.location.href;

  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(url);
    return url;
  }

  const input = document.createElement("input");
  input.value = url;
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  document.body.removeChild(input);

  return url;
}
