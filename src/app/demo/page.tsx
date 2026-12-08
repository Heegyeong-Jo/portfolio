import type { Metadata } from "next";
import Link from "next/link";
import { STUDY } from "@/data/demo";
import { site } from "@/data/profile";
import Dashboard from "./Dashboard";
import "./demo.css";

export const metadata: Metadata = {
  title: `임상시험 모니터링 데모 | ${site.name}`,
  description: "가상 데이터로 만든 임상시험 모니터링 대시보드 데모",
};

export default function DemoPage() {
  return (
    <>
      <header className="top">
        <div className="wrap top-inner">
          <Link href="/" className="brand">
            {site.nameEn}
          </Link>
          <nav>
            <Link href="/">← 포트폴리오로</Link>
          </nav>
        </div>
      </header>
      <main className="wrap demo-main">
        <p className="eyebrow">데모 · {STUDY.code}</p>
        <h1 className="demo-title">임상시험 모니터링 대시보드</h1>
        <p className="demo-lead">
          {STUDY.title}의 등록 현황, 쿼리 처리, 이상사례를 한 화면에서 확인합니다. 자료 기준은 {STUDY.cutoff}
          입니다.
        </p>
        <p className="notice">
          <strong>가상 데이터</strong> 이 화면의 모든 숫자는 코드로 생성한 것이며 실제 임상시험, 기관, 대상자와
          무관합니다. 포트폴리오용으로 새로 작성한 화면입니다.
        </p>
        <Dashboard />
      </main>
    </>
  );
}
