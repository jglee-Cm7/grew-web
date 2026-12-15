"use client";

import { useEffect, useState } from "react";
import {
  CustomOverlayMap,
  Map,
  MapMarker,
  useKakaoLoader,
} from "react-kakao-maps-sdk";

type Marker = { title: string; lat: number; lng: number };

const KAKAO_APP_KEY = process.env.NEXT_PUBLIC_KAKAO_JAVASCRIPT_APP_KEY;
/** 이 시간 안에 지도가 만들어지지 않으면 실패 안내로 바꾼다. */
const LOAD_TIMEOUT_MS = 8000;

/** 마우스가 있는 기기에서만 hover로 이름을 보여 준다. 터치에서는 탭으로만 토글한다. */
const canHover = () => window.matchMedia("(hover: hover)").matches;

function EventMarker({
  marker,
  open,
  onToggle,
  onHoverChange,
}: {
  marker: Marker;
  open: boolean;
  onToggle: () => void;
  onHoverChange: (hovered: boolean) => void;
}) {
  return (
    <>
      <MapMarker
        position={{ lat: marker.lat, lng: marker.lng }}
        title={marker.title}
        clickable
        onClick={onToggle}
        onMouseOver={() => canHover() && onHoverChange(true)}
        onMouseOut={() => canHover() && onHoverChange(false)}
      />
      {open && (
        <CustomOverlayMap
          position={{ lat: marker.lat, lng: marker.lng }}
          yAnchor={1}
        >
          <div className="relative">
            <div
              className="absolute top-[-85px] left-1/2 -translate-x-1/2 transform"
              style={{ width: "fit-content" }}
            >
              <div className="min-w-max rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-lg">
                <span className="text-sm font-medium whitespace-nowrap text-gray-800">
                  {marker.title}
                </span>
              </div>
            </div>
          </div>
        </CustomOverlayMap>
      )}
    </>
  );
}

/** 지도를 불러오지 못했을 때: 같은 크기의 상자에 안내와 카카오맵 링크 (큰 글자에서는 내용만큼 늘어난다) */
function MapFallback({ markers }: { markers: Marker[] }) {
  return (
    <div className="flex min-h-[350px] w-full flex-col items-center justify-center gap-3 bg-gray-50 px-4 py-6 text-center">
      <p className="text-gray-700">지도를 불러오지 못했습니다.</p>
      <ul className="flex flex-col items-center">
        {markers.map((marker) => (
          <li key={marker.title}>
            <a
              href={`https://map.kakao.com/link/map/${encodeURIComponent(marker.title)},${marker.lat},${marker.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-gray-800 underline underline-offset-4"
            >
              {marker.title} 카카오맵에서 보기
              <span className="sr-only"> (새 창에서 열림)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LoadedKakaoMap({
  appkey,
  markers,
}: {
  appkey: string;
  markers: Marker[];
}) {
  const [loading, error] = useKakaoLoader({ appkey });
  const [created, setCreated] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  // 클릭(탭)으로 고정한 마커와 마우스를 올린 마커. 둘 중 하나면 이름을 보여 준다.
  const [pinnedTitle, setPinnedTitle] = useState<string | null>(null);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  useEffect(() => {
    if (created) return;
    const timer = window.setTimeout(() => setTimedOut(true), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [created]);

  if (error || (timedOut && !created)) return <MapFallback markers={markers} />;

  return (
    <div className="relative h-[350px] w-full">
      {(loading || !created) && (
        <div
          className="absolute inset-0 z-10 animate-pulse bg-gray-100 motion-reduce:animate-none"
          aria-hidden="true"
        />
      )}
      <p className="sr-only" role="status">
        {loading || !created ? "지도를 불러오는 중입니다" : ""}
      </p>
      <Map // 지도를 표시할 Container
        id="map"
        // 처음에는 마커들의 가운데를 보여 주고, 지도가 만들어지면 모든 마커가 들어오게 맞춘다.
        center={{
          lat: markers.reduce((sum, m) => sum + m.lat, 0) / markers.length,
          lng: markers.reduce((sum, m) => sum + m.lng, 0) / markers.length,
        }}
        style={{
          // 지도의 크기
          width: "100%",
          height: "350px",
        }}
        level={8} // 지도의 확대 레벨
        onCreate={(map) => {
          setCreated(true);
          if (markers.length < 2) return;
          const bounds = new kakao.maps.LatLngBounds();
          for (const m of markers) {
            bounds.extend(new kakao.maps.LatLng(m.lat, m.lng));
          }
          // 마커 위 이름 말풍선이 잘리지 않게 위쪽 여백을 더 둔다.
          map.setBounds(bounds, 100, 60, 40, 60);
        }}
        onClick={() => setPinnedTitle(null)}
      >
        {markers.map((marker) => (
          <EventMarker
            key={marker.title}
            marker={marker}
            open={pinnedTitle === marker.title || hoveredTitle === marker.title}
            onToggle={() =>
              setPinnedTitle((prev) =>
                prev === marker.title ? null : marker.title,
              )
            }
            onHoverChange={(hovered) =>
              setHoveredTitle((prev) =>
                hovered ? marker.title : prev === marker.title ? null : prev,
              )
            }
          />
        ))}
      </Map>
    </div>
  );
}

export function KakaoMap({ markers }: { markers: Marker[] }) {
  // 키가 없으면 SDK를 부르지 않고 바로 안내를 보여 준다.
  if (!KAKAO_APP_KEY) return <MapFallback markers={markers} />;
  return <LoadedKakaoMap appkey={KAKAO_APP_KEY} markers={markers} />;
}
