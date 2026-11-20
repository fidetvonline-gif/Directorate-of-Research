import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const INSTITUTIONAL_MEDIA_FALLBACK =
  "https://fedpolyukana.edu.ng/wp-content/uploads/2026/06/ChatGPT-Image-Jun-30-2026-12_31_08-PM.png";

const VERIFIED_ASSET_MAPPING: Record<string, string> = {
  "logo.png": "https://fedpolyukana.edu.ng/wp-content/uploads/2026/07/Logo-150x150-removebg-preview.png",
  "logo-1-1.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2026/07/Logo-150x150-removebg-preview.png",
  "logo-1.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2026/07/Logo-150x150-removebg-preview.png",
  "logo-footer.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2026/07/Logo-150x150-removebg-preview.png",
  "rector.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2025/02/RECTOR.jpg",
  "hero-home.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2021/04/LIBRARY-PIC-FOR-SLIDERS-RESO.jpg",
  "494518.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/494518.jpg",
  "img-20260311-wa00151.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/IMG-20260311-WA00151.jpg",
  "img-20260223-wa0053.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/IMG-20260223-WA0053-300x200.jpg",
  "approval-of-19-programmes-pic.jpeg": "https://fedpolyukana.edu.ng/wp-content/uploads/2025/06/Approval-of-19-programmes-pic.jpeg",
  "fpu-entrance-gate-resized.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2023/05/FPU-Entrance-gate-resized.jpg",
  "capture-portal-pic.png": "https://fedpolyukana.edu.ng/wp-content/uploads/2023/01/Capture-portal-pic.png",
  "cross-section-of-students-during-3rd-matriculation-ceremony.jpg":
    "https://fedpolyukana.edu.ng/wp-content/uploads/2020/06/cross-section-of-students-during-3rd-matriculation-ceremony.jpg",
  "scan0003.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2022/01/scan0003-219x300.jpg",
  "rector-2.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2021/10/RECTOR-2.jpg",
  "ukana-hall.jpeg": "https://fedpolyukana.edu.ng/wp-content/uploads/2020/05/ukana-hall.jpeg",
  "logoukana.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2019/07/Logoukana-100x100.jpg",
  "three-man-committee.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2020/12/Three-man-committee-768x576.jpg",
  "deputy-rector-signing-condolence-register.jpg":
    "https://fedpolyukana.edu.ng/wp-content/uploads/2020/10/Deputy-Rector-signing-condolence-register.jpg",
  "covid-19-image.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2020/10/covid-19-image.jpg",
  "rector-federal-polythecnic-ukana.jpg":
    "https://fedpolyukana.edu.ng/wp-content/uploads/2020/07/Rector-Federal-Polythecnic-Ukana.jpg",
  "procession-of-principal-staff-and-members-of-academic-board.jpg":
    "https://fedpolyukana.edu.ng/wp-content/uploads/2020/06/procession-of-principal-staff-and-members-of-academic-board.jpg",
  "cross-section-of-computer-science-students.jpg":
    "https://fedpolyukana.edu.ng/wp-content/uploads/2020/06/CROSS-SECTION-OF-COMPUTER-SCIENCE-STUDENTS.jpg",
  "ukana-men.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2020/05/ukana-men.jpg",
  "ukana-rector.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2020/05/Ukana-rector.jpg",
  "ukana-management-staff.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2020/05/Ukana-Management-staff.jpg",
  "student3.jpg": "https://fedpolyukana.edu.ng/wp-content/uploads/2019/08/STUDENT3.jpg",
};

/**
 * Resolves relative legacy media references to reachable, verified institutional asset URLs.
 */
export function resolveAssetUrl(url: string | null | undefined): string {
  if (!url) {
    return INSTITUTIONAL_MEDIA_FALLBACK;
  }

  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  const cleanUrl = url.split("?")[0];
  const rawFilename = cleanUrl.substring(cleanUrl.lastIndexOf("/") + 1);
  const strippedFilename = rawFilename.replace(/^[a-f0-9]{8}-/i, "");
  const lowerFilename = strippedFilename.toLowerCase();

  if (lowerFilename && VERIFIED_ASSET_MAPPING[lowerFilename]) {
    return VERIFIED_ASSET_MAPPING[lowerFilename];
  }

  if (strippedFilename && /\.(png|jpg|jpeg|gif|svg|webp|ico)$/i.test(strippedFilename)) {
    return `https://fedpolyukana.edu.ng/wp-content/uploads/2026/06/${strippedFilename}`;
  }

  return url;
}

/**
 * Normalizes article HTML for standalone React rendering:
 * preserves verified image URLs from srcset when present before stripping WordPress classes/attributes.
 */
export function sanitizeArticleHtml(html: string | null | undefined): string {
  if (!html) return "";

  let clean = html;

  // Normalize <img> tags (extracting full-res/valid external URL from srcset if src was a legacy local path)
  clean = clean.replace(/<img\s+[^>]*>/gi, (match) => {
    const srcMatch = match.match(/src=["']([^"']+)["']/i);
    const srcsetMatch = match.match(/srcset=["']([^"']+)["']/i);
    let targetSrc = srcMatch ? srcMatch[1] : "";

    if (targetSrc && !targetSrc.startsWith("http") && srcsetMatch) {
      const externalCandidate = srcsetMatch[1]
        .split(",")
        .map((s) => s.trim().split(/\s+/)[0])
        .find((u) => u.startsWith("https://"));
      if (externalCandidate) {
        targetSrc = externalCandidate;
      }
    }

    const normalized = resolveAssetUrl(targetSrc);
    let updatedImg = srcMatch ? match.replace(srcMatch[1], normalized) : match;
    updatedImg = updatedImg.replace(/\s+(srcset|sizes|data-id|data-link)=["'][^"']*["']/gi, "");
    updatedImg = updatedImg.replace(/\bwp-(?:block|image|embed)[^\s"']*/gi, "");
    if (!updatedImg.toLowerCase().includes("referrerpolicy")) {
      updatedImg = updatedImg.replace("<img", '<img referrerpolicy="no-referrer"');
    }
    return updatedImg;
  });

  // Remove remaining legacy block classes & metadata
  clean = clean.replace(/\s+(data-id|data-link)=["'][^"']*["']/gi, "");
  clean = clean.replace(/\bwp-(?:block|image|embed)[^\s"']*/gi, "");
  clean = clean.replace(/\bblocks-gallery-item\b/gi, "");

  return clean;
}
