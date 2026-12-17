import { DEVELOPER_INFO } from "../data/portfolioData";

export async function handleResumeDownload(e) {
    if (e) e.preventDefault();

    try {
        const response = await fetch(DEVELOPER_INFO.resumeUrl, { method: "HEAD" });
        const contentType = response.headers.get("content-type") || "";

        if (response.ok && contentType.includes("application/pdf")) {
            const link = document.createElement("a");
            link.href = DEVELOPER_INFO.resumeUrl;
            link.download = "Arvind kumar.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            return;
        }
    } catch {
        // Fallback if PDF file is not found
    }

    alert(
        "CV file 'Arvind kumar.pdf' was not found in the public/ folder."
    );
}
