import Link from "next/link"; // spa 유지를 위해서 필요
import { log } from "console";

import Header from "@/app/components/header";

// nextJS는 웹 어플 처음 진입 시 SSR을 한다.
// 그러나 이미 들어온 경우엔 CSR을 한다

//  서버 컴포넌트이고 서버에서 실행 됨
export default function Home() {
  log("실행중");
  return (
    <main>
      <Header/>
        <p>
          {/* 다른 페이지로 이동 O */}
          <Link href="about">About</Link>
        </p>
     
    </main>
  );
}
