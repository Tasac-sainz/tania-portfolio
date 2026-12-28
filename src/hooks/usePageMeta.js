import { useEffect } from "react";

const usePageMeta = ({ title, description, canonicalPath }) => {
    useEffect(() => {
        if (title) {
            document.title = title;
        }

        if (description) {
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) {
                metaDesc.setAttribute("content", description);
            }
        }

        if (canonicalPath) {
            const canonical = document.querySelector('link[rel="canonical"]');
            if (canonical) {
                canonical.setAttribute(
                    "href",
                    `https://www.fenixwebs.com${canonicalPath}`,
                );
            }
        }
    }, [title, description, canonicalPath]);
};

export default usePageMeta;
