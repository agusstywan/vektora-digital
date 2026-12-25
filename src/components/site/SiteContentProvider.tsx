import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_SITE_CONTENT, type SiteContent } from "@/lib/cms-schema";
import { fetchSiteContent } from "@/lib/cms-client";
import { testConnection } from "@/lib/firebase";

interface SiteContentContextValue {
  content: SiteContent;
  isLoaded: boolean;
  hasSeededDocs: boolean;
  refresh: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  isLoaded: false,
  hasSeededDocs: false,
  refresh: async () => {},
});

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasSeededDocs, setHasSeededDocs] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const result = await fetchSiteContent();
      setContent(result.content);
      setHasSeededDocs(result.hasSeededDocs);
    } catch {
      // Keep default/current content visible if Firestore is temporarily unreachable
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    void testConnection();
    void refresh();
  }, [refresh]);

  return (
    <SiteContentContext.Provider value={{ content, isLoaded, hasSeededDocs, refresh }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
