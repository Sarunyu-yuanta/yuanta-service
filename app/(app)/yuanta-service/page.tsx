import type { Metadata } from "next";
import YuantaApp from "@/components/app/YuantaApp";
import HomePanel from "@/components/panels/HomePanel";
import ChatPanel from "@/components/panels/ChatPanel";
import AccountPanel from "@/components/panels/AccountPanel";
import ResearchPanel from "@/components/panels/ResearchPanel";
import BlockTradePanel from "@/components/panels/BlockTradePanel";
import YtProductsPanel from "@/components/panels/YtProductsPanel";
import WealthPanel from "@/components/panels/WealthPanel";
import ExploreScreen from "@/components/explore/ExploreScreen";

export const metadata: Metadata = { title: { absolute: "YSinvest · YUANTA Services" } };

/* "/yuanta-service" — the whole YUANTA Services app on one page. It opens on Home; moving
   around never changes the URL or loads a page (see components/app/YuantaApp). */
export default function Page() {
  return (
    <YuantaApp
      panels={{
        home: <HomePanel />,
        chat: <ChatPanel />,
        account: <AccountPanel />,
        research: <ResearchPanel />,
        "block-trade": <BlockTradePanel />,
        "yt-products": <YtProductsPanel />,
        wealth: <WealthPanel />,
        explore: <ExploreScreen initial="transactions" />,
      }}
    />
  );
}
