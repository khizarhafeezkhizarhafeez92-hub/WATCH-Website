"use client";



import Link from "next/link";

import { useState, useEffect } from "react";



function getEndTime() {

  if (typeof window !== "undefined") {

    const stored = sessionStorage.getItem("flashSaleEnd");

    if (stored) return parseInt(stored, 10);

    const end = Date.now() + 48 * 60 * 60 * 1000;

    sessionStorage.setItem("flashSaleEnd", String(end));

    return end;

  }

  return Date.now() + 48 * 60 * 60 * 1000;

}



function formatTime(ms: number) {

  const totalSeconds = Math.max(0, Math.floor(ms / 1000));

  const hours = Math.floor(totalSeconds / 3600);

  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const seconds = totalSeconds % 60;

  return [

    String(hours).padStart(2, "0"),

    String(minutes).padStart(2, "0"),

    String(seconds).padStart(2, "0"),

  ];

}



export function FlashSaleCountdownBanner() {

  const [endTime, setEndTime] = useState<number | null>(null);

  const [left, setLeft] = useState<number>(0);



  useEffect(() => {

    const end = getEndTime();

    setEndTime(end);

    setLeft(end - Date.now());

    const t = setInterval(() => {

      setLeft(getEndTime() - Date.now());

    }, 1000);

    return () => clearInterval(t);

  }, []);



  const [h, m, s] = formatTime(left);



  return (

    <div className="bg-blue-black-mix py-2.5 px-4 text-center text-sm font-medium border-b border-blue-500/30">

      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3 gap-y-1">

        <span className="uppercase tracking-wide font-semibold">FLASH SALE: 20% OFF ALL CASIO WATCHES</span>

        {endTime !== null && (

          <span className="inline-flex items-center gap-1 tabular-nums bg-black/30 rounded-md px-2 py-0.5 border border-white/20">

            <span>{h}</span><span className="opacity-70">:</span><span>{m}</span><span className="opacity-70">:</span><span>{s}</span>

          </span>

        )}

        <Link

          href="/special-offers"

          className="inline-flex items-center rounded-md bg-white/15 border border-white/35 px-3 py-0.5 font-semibold hover:bg-white/25 transition-colors no-underline"

        >

          Shop Now

        </Link>

      </div>

    </div>

  );

}


