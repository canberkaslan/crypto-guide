import { useState } from "react";

const sections = [
  {
    id: "network",
    title: "🌐 Network (Ağ)",
    subtitle: "Bilgisayarlar nasıl konuşuyor?",
  },
  {
    id: "blockchain",
    title: "⛓️ Blockchain",
    subtitle: "Bloklar nasıl zincirleniyor?",
  },
  {
    id: "wallet",
    title: "👛 Cüzdan & Anahtarlar",
    subtitle: "Public Key, Private Key, Adres",
  },
  {
    id: "transaction",
    title: "💸 İşlem (Transaction)",
    subtitle: "Para nasıl gönderilir?",
  },
  {
    id: "mining",
    title: "⛏️ Madencilik",
    subtitle: "Kim onaylıyor, nasıl kazanıyor?",
  },
  {
    id: "exchange",
    title: "🏦 Borsa (Exchange)",
    subtitle: "Binance, CEX vs DEX nedir?",
  },
  {
    id: "binance",
    title: "📊 Binance Terimleri",
    subtitle: "Spot, Futures, Margin, Order...",
  },
  {
    id: "layers",
    title: "🧱 Layer 1 / Layer 2",
    subtitle: "Ağ katmanları nedir?",
  },
  {
    id: "defi",
    title: "🔄 DeFi & Token",
    subtitle: "Merkeziyetsiz finans dünyası",
  },
];

// ============== VISUAL DIAGRAMS ==============

const NetworkDiagram = () => {
  const [activeNode, setActiveNode] = useState(null);
  const nodes = [
    { id: 1, x: 200, y: 80, label: "Düğüm A\n🇹🇷 İstanbul" },
    { id: 2, x: 400, y: 60, label: "Düğüm B\n🇩🇪 Berlin" },
    { id: 3, x: 550, y: 160, label: "Düğüm C\n🇺🇸 New York" },
    { id: 4, x: 100, y: 220, label: "Düğüm D\n🇯🇵 Tokyo" },
    { id: 5, x: 330, y: 250, label: "Düğüm E\n🇧🇷 São Paulo" },
    { id: 6, x: 520, y: 300, label: "Düğüm F\n🇦🇺 Sydney" },
  ];
  const edges = [
    [1, 2], [1, 4], [1, 5], [2, 3], [2, 5], [3, 6], [4, 5], [5, 6], [3, 5], [4, 6],
  ];

  return (
    <div>
      <svg viewBox="0 0 650 380" style={{ width: "100%", maxWidth: 650, display: "block", margin: "0 auto" }}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {edges.map(([a, b], i) => {
          const na = nodes.find(n => n.id === a);
          const nb = nodes.find(n => n.id === b);
          const isActive = activeNode === a || activeNode === b;
          return (
            <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
              stroke={isActive ? "#f7931a" : "#334155"} strokeWidth={isActive ? 2.5 : 1.2}
              strokeDasharray={isActive ? "none" : "6,4"} opacity={isActive ? 1 : 0.5}
              style={{ transition: "all 0.3s" }} />
          );
        })}
        {nodes.map(n => (
          <g key={n.id} onMouseEnter={() => setActiveNode(n.id)} onMouseLeave={() => setActiveNode(null)}
            style={{ cursor: "pointer" }}>
            <circle cx={n.x} cy={n.y} r={activeNode === n.id ? 32 : 28}
              fill={activeNode === n.id ? "#f7931a" : "#1e293b"} stroke="#f7931a"
              strokeWidth={activeNode === n.id ? 3 : 1.5}
              filter={activeNode === n.id ? "url(#glow)" : "none"}
              style={{ transition: "all 0.3s" }} />
            {n.label.split("\n").map((line, i) => (
              <text key={i} x={n.x} y={n.y + (i - 0.5) * 14} textAnchor="middle"
                fill={activeNode === n.id ? "#000" : "#e2e8f0"} fontSize="10"
                fontWeight={i === 0 ? "bold" : "normal"} fontFamily="monospace">
                {line}
              </text>
            ))}
          </g>
        ))}
        <text x="325" y="365" textAnchor="middle" fill="#94a3b8" fontSize="12" fontStyle="italic">
          👆 Düğümlerin üzerine gel — bağlantıları gör
        </text>
      </svg>
      <div style={{ background: "#0f172a", border: "1px solid #f7931a33", borderRadius: 8, padding: "12px 16px", marginTop: 12, fontSize: 14, color: "#cbd5e1", lineHeight: 1.7 }}>
        <strong style={{ color: "#f7931a" }}>Network = Bilgisayarların Ağı.</strong> Her düğüm (node) blockchain'in
        tam kopyasını tutar. Hiçbir merkez yok. Bir düğüm kapansa, diğerleri çalışmaya devam eder.
        Veriyi silmek için <em>tüm düğümleri aynı anda</em> kapatman gerekir — bu imkansız.
      </div>
    </div>
  );
};

const BlockchainDiagram = () => {
  const [hoveredBlock, setHoveredBlock] = useState(null);
  const blocks = [
    { id: 1, hash: "0000a1b2c3", prevHash: "000000", txs: ["Ali → Ayşe: 2 BTC", "Veli → Can: 0.5 BTC"], time: "10:00" },
    { id: 2, hash: "0000d4e5f6", prevHash: "0000a1b2c3", txs: ["Can → Fatma: 1 BTC"], time: "10:10" },
    { id: 3, hash: "0000g7h8i9", prevHash: "0000d4e5f6", txs: ["Fatma → Mehmet: 0.3 BTC", "Ayşe → Veli: 1.5 BTC"], time: "10:20" },
  ];

  return (
    <div>
      <div style={{ display: "flex", gap: 0, alignItems: "center", overflowX: "auto", padding: "20px 0" }}>
        {blocks.map((b, i) => (
          <div key={b.id} style={{ display: "flex", alignItems: "center" }}>
            <div
              onMouseEnter={() => setHoveredBlock(b.id)}
              onMouseLeave={() => setHoveredBlock(null)}
              style={{
                background: hoveredBlock === b.id ? "#1a1a2e" : "#0f172a",
                border: `2px solid ${hoveredBlock === b.id ? "#f7931a" : "#334155"}`,
                borderRadius: 12, padding: 16, minWidth: 180,
                transition: "all 0.3s", cursor: "pointer",
                boxShadow: hoveredBlock === b.id ? "0 0 20px #f7931a33" : "none",
              }}>
              <div style={{ fontSize: 11, color: "#f7931a", fontWeight: "bold", marginBottom: 8, fontFamily: "monospace" }}>
                BLOK #{b.id} — {b.time}
              </div>
              <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4, fontFamily: "monospace" }}>
                Hash: <span style={{ color: "#22d3ee" }}>{b.hash}</span>
              </div>
              <div style={{ fontSize: 10, color: "#64748b", marginBottom: 10, fontFamily: "monospace" }}>
                Önceki: <span style={{ color: "#f472b6" }}>{b.prevHash}</span>
              </div>
              <div style={{ borderTop: "1px solid #334155", paddingTop: 8 }}>
                {b.txs.map((tx, j) => (
                  <div key={j} style={{ fontSize: 11, color: "#e2e8f0", marginBottom: 3 }}>📄 {tx}</div>
                ))}
              </div>
            </div>
            {i < blocks.length - 1 && (
              <div style={{ display: "flex", alignItems: "center", padding: "0 4px" }}>
                <svg width="40" height="24"><path d="M0 12 L30 12 M25 6 L33 12 L25 18" fill="none" stroke="#f7931a" strokeWidth="2" /></svg>
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{ background: "#0f172a", border: "1px solid #f7931a33", borderRadius: 8, padding: "12px 16px", fontSize: 14, color: "#cbd5e1", lineHeight: 1.7 }}>
        <strong style={{ color: "#f7931a" }}>Zincir mantığı:</strong> Her blok, önceki bloğun <span style={{ color: "#22d3ee" }}>hash</span>'ini içerir.
        Blok #2'nin "<span style={{ color: "#f472b6" }}>Önceki Hash</span>" değeri = Blok #1'in hash'i.
        Blok #1'deki bir işlemi değiştirirsen hash değişir → Blok #2 geçersiz olur → Blok #3 de → tüm zincir bozulur.
        Bu yüzden <em>geçmişi değiştirmek imkansız.</em>
      </div>
    </div>
  );
};

const WalletDiagram = () => (
  <div>
    <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center", padding: "16px 0" }}>
      {/* Private Key */}
      <div style={{ background: "#450a0a", border: "2px solid #ef4444", borderRadius: 12, padding: "14px 20px", maxWidth: 420, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 12, color: "#ef4444", fontWeight: "bold", marginBottom: 4 }}>🔐 PRIVATE KEY (Özel Anahtar)</div>
        <div style={{ fontSize: 10, color: "#fca5a5", fontFamily: "monospace", wordBreak: "break-all" }}>5HueCGU8rMjxEXxiPuD5BDku4MkFq...</div>
        <div style={{ fontSize: 11, color: "#fca5a5", marginTop: 6 }}>⚠️ KİMSEYLE PAYLAŞMA! Bunu bilen parayı harcayabilir.</div>
      </div>
      <svg width="24" height="40"><path d="M12 0 L12 30 M6 24 L12 32 L18 24" fill="none" stroke="#f7931a" strokeWidth="2" /></svg>
      <div style={{ fontSize: 10, color: "#94a3b8", fontStyle: "italic" }}>Eliptik eğri kriptografisi ile türetilir (tek yönlü, geri gidilemez)</div>
      {/* Public Key */}
      <div style={{ background: "#0c4a6e", border: "2px solid #0ea5e9", borderRadius: 12, padding: "14px 20px", maxWidth: 420, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 12, color: "#0ea5e9", fontWeight: "bold", marginBottom: 4 }}>🔓 PUBLIC KEY (Açık Anahtar)</div>
        <div style={{ fontSize: 10, color: "#7dd3fc", fontFamily: "monospace", wordBreak: "break-all" }}>04b0bd634234abbb1ba1e986...</div>
        <div style={{ fontSize: 11, color: "#7dd3fc", marginTop: 6 }}>Herkese açık, paylaşılabilir</div>
      </div>
      <svg width="24" height="40"><path d="M12 0 L12 30 M6 24 L12 32 L18 24" fill="none" stroke="#f7931a" strokeWidth="2" /></svg>
      <div style={{ fontSize: 10, color: "#94a3b8", fontStyle: "italic" }}>Hash fonksiyonu ile kısaltılır</div>
      {/* Address */}
      <div style={{ background: "#14532d", border: "2px solid #22c55e", borderRadius: 12, padding: "14px 20px", maxWidth: 420, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 12, color: "#22c55e", fontWeight: "bold", marginBottom: 4 }}>📬 ADRES (Address)</div>
        <div style={{ fontSize: 10, color: "#86efac", fontFamily: "monospace", wordBreak: "break-all" }}>1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa</div>
        <div style={{ fontSize: 11, color: "#86efac", marginTop: 6 }}>Para almak için bunu paylaşırsın. "Hesap numarası" gibi düşün.</div>
      </div>
    </div>
    <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
      <div style={{ flex: 1, minWidth: 200, background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: 12, fontSize: 12, color: "#cbd5e1", lineHeight: 1.6 }}>
        <strong style={{ color: "#f7931a" }}>Analoji:</strong><br />
        Private Key = Evin anahtarı 🔑<br />
        Public Key = Evin koordinatları 📍<br />
        Adres = Evin sokak adresi 🏠<br />
        Herkes adresini bilir, ama kapıyı sadece anahtarı olan açar.
      </div>
      <div style={{ flex: 1, minWidth: 200, background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: 12, fontSize: 12, color: "#cbd5e1", lineHeight: 1.6 }}>
        <strong style={{ color: "#f7931a" }}>Seed Phrase:</strong><br />
        12-24 kelimelik gizli cümle.<br />
        <span style={{ fontFamily: "monospace", fontSize: 10, color: "#fbbf24" }}>apple bridge cat door eagle fox...</span><br />
        Tüm private key'lerin bu cümleden türer. Bunu kaybedersen = paranı kaybedersin. Müşteri hizmetleri YOK.
      </div>
    </div>
  </div>
);

const TransactionDiagram = () => {
  const [step, setStep] = useState(0);
  const steps = [
    { label: "1. İşlem Oluştur", icon: "✍️", desc: "Sen diyorsun: \"0.1 BTC'yi şu adrese gönder.\" Cüzdanın bu komutu oluşturur." },
    { label: "2. İmzala", icon: "🔐", desc: "Cüzdanın private key ile işlemi dijital olarak imzalar. Bu, paranın sana ait olduğunu kanıtlar." },
    { label: "3. Ağa Yayınla", icon: "📡", desc: "İmzalı işlem tüm node'lara yayılır. Mempool (bekleme havuzu) denen yere düşer." },
    { label: "4. Madenci Seçer", icon: "⛏️", desc: "Madenciler mempool'dan işlemleri alır. Fee (ücret) yüksek olan önce seçilir." },
    { label: "5. Bloğa Eklenir", icon: "📦", desc: "Madenci bulmacayı çözer, işlemin dahil olduğu yeni bloğu ağa duyurur." },
    { label: "6. Onaylandı ✅", icon: "✅", desc: "Diğer node'lar doğrular. 6 onay (~60dk) sonra işlem geri alınamaz hale gelir." },
  ];

  return (
    <div>
      <div style={{ display: "flex", gap: 4, marginBottom: 16, flexWrap: "wrap" }}>
        {steps.map((s, i) => (
          <button key={i} onClick={() => setStep(i)} style={{
            background: step === i ? "#f7931a" : "#1e293b",
            color: step === i ? "#000" : "#94a3b8",
            border: "1px solid " + (step === i ? "#f7931a" : "#334155"),
            borderRadius: 8, padding: "8px 12px", cursor: "pointer",
            fontSize: 12, fontWeight: step === i ? "bold" : "normal",
            transition: "all 0.2s", flex: "1 1 auto", minWidth: 80,
          }}>
            {s.icon} {s.label}
          </button>
        ))}
      </div>
      <div style={{ background: "#0f172a", border: "2px solid #f7931a", borderRadius: 12, padding: 20, minHeight: 100 }}>
        <div style={{ fontSize: 22, marginBottom: 8 }}>{steps[step].icon}</div>
        <div style={{ fontSize: 16, fontWeight: "bold", color: "#f7931a", marginBottom: 8 }}>{steps[step].label}</div>
        <div style={{ fontSize: 14, color: "#e2e8f0", lineHeight: 1.7 }}>{steps[step].desc}</div>
      </div>
      {/* Progress bar */}
      <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
        {steps.map((_, i) => (
          <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? "#f7931a" : "#334155", transition: "all 0.3s" }} />
        ))}
      </div>
    </div>
  );
};

const MiningDiagram = () => (
  <div>
    <svg viewBox="0 0 600 300" style={{ width: "100%", maxWidth: 600, display: "block", margin: "0 auto" }}>
      {/* Mempool */}
      <rect x="10" y="20" width="160" height="120" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
      <text x="90" y="50" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="bold">📋 MEMPOOL</text>
      <text x="90" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="10">Bekleyen İşlemler</text>
      <text x="90" y="90" textAnchor="middle" fill="#fbbf24" fontSize="9">💸 Ali→Ayşe 0.5BTC fee:$2</text>
      <text x="90" y="105" textAnchor="middle" fill="#22d3ee" fontSize="9">💸 Can→Veli 1BTC fee:$8</text>
      <text x="90" y="120" textAnchor="middle" fill="#a78bfa" fontSize="9">💸 Fatma→Elif 0.2BTC fee:$1</text>
      {/* Arrow */}
      <path d="M175 80 L220 80" fill="none" stroke="#f7931a" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <defs><marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#f7931a" /></marker></defs>
      {/* Miner */}
      <rect x="225" y="20" width="160" height="120" rx="12" fill="#1e293b" stroke="#f7931a" strokeWidth="2" />
      <text x="305" y="48" textAnchor="middle" fill="#f7931a" fontSize="12" fontWeight="bold">⛏️ MADENCİ</text>
      <text x="305" y="68" textAnchor="middle" fill="#e2e8f0" fontSize="10">Bulmaca çöz:</text>
      <text x="305" y="86" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">hash(blok + nonce)</text>
      <text x="305" y="100" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">= 0000????...</text>
      <text x="305" y="118" textAnchor="middle" fill="#fbbf24" fontSize="9">Milyarlarca deneme/saniye</text>
      {/* Arrow */}
      <path d="M390 80 L430 80" fill="none" stroke="#22c55e" strokeWidth="2" markerEnd="url(#arrowG)" />
      <defs><marker id="arrowG" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#22c55e" /></marker></defs>
      {/* New Block */}
      <rect x="435" y="20" width="155" height="120" rx="12" fill="#14532d" stroke="#22c55e" strokeWidth="2" />
      <text x="512" y="48" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="bold">📦 YENİ BLOK</text>
      <text x="512" y="68" textAnchor="middle" fill="#86efac" fontSize="10">Zincire eklendi!</text>
      <text x="512" y="90" textAnchor="middle" fill="#e2e8f0" fontSize="9">Ödül: 3.125 BTC</text>
      <text x="512" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="9">+ İşlem ücretleri</text>
      <text x="512" y="122" textAnchor="middle" fill="#fbbf24" fontSize="9">≈ $300,000+ 💰</text>
      {/* Bottom explanation */}
      <rect x="10" y="170" width="580" height="110" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1" />
      <text x="300" y="195" textAnchor="middle" fill="#f7931a" fontSize="13" fontWeight="bold">Neden Bu Kadar Enerji Harcanıyor?</text>
      <text x="300" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="11">Bulmacayı çözmek = güvenliği sağlamak. Sistemi hacklemek için</text>
      <text x="300" y="236" textAnchor="middle" fill="#cbd5e1" fontSize="11">tüm madencilerden daha fazla hesaplama gücüne sahip olman gerekir.</text>
      <text x="300" y="258" textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="bold">Buna "%51 saldırısı" denir — Bitcoin için pratik olarak imkansız.</text>
    </svg>
  </div>
);

const ExchangeDiagram = () => (
  <div>
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {/* CEX */}
      <div style={{ flex: 1, minWidth: 260, background: "#0f172a", border: "2px solid #f7931a", borderRadius: 12, padding: 16 }}>
        <div style={{ fontSize: 16, fontWeight: "bold", color: "#f7931a", marginBottom: 12 }}>🏦 Merkezi Borsa (CEX)</div>
        <div style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.7, marginBottom: 12 }}>
          Binance, Coinbase, BtcTurk, Paribu gibi <strong>şirketler</strong>. Aracıdır.
        </div>
        <div style={{ background: "#1e293b", borderRadius: 8, padding: 12, marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>Nasıl çalışır:</div>
          <div style={{ fontSize: 12, color: "#e2e8f0", lineHeight: 1.8 }}>
            1️⃣ Hesap aç + Kimlik doğrula (KYC)<br />
            2️⃣ TL / USD yatır<br />
            3️⃣ Kripto al/sat<br />
            4️⃣ İstersen cüzdanına çek
          </div>
        </div>
        <div style={{ background: "#450a0a", borderRadius: 8, padding: 10, fontSize: 11, color: "#fca5a5" }}>
          ⚠️ Paranı borsada tutarsan, anahtar borsanın elinde. FTX battığında milyarlar yok oldu.
          <br /><strong>"Not your keys, not your coins"</strong>
        </div>
      </div>
      {/* DEX */}
      <div style={{ flex: 1, minWidth: 260, background: "#0f172a", border: "2px solid #22d3ee", borderRadius: 12, padding: 16 }}>
        <div style={{ fontSize: 16, fontWeight: "bold", color: "#22d3ee", marginBottom: 12 }}>🔄 Merkeziyetsiz Borsa (DEX)</div>
        <div style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.7, marginBottom: 12 }}>
          Uniswap, PancakeSwap gibi <strong>akıllı sözleşmeler</strong>. Şirket yok.
        </div>
        <div style={{ background: "#1e293b", borderRadius: 8, padding: 12, marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>Nasıl çalışır:</div>
          <div style={{ fontSize: 12, color: "#e2e8f0", lineHeight: 1.8 }}>
            1️⃣ Cüzdanını bağla (MetaMask vb.)<br />
            2️⃣ Doğrudan token takas et<br />
            3️⃣ Likidite havuzları fiyatı belirler<br />
            4️⃣ KYC yok, aracı yok
          </div>
        </div>
        <div style={{ background: "#042f2e", borderRadius: 8, padding: 10, fontSize: 11, color: "#5eead4" }}>
          ✅ Anahtarlar her zaman sende. Ama arayüz daha karmaşık ve hata yaparsan geri dönüş yok.
        </div>
      </div>
    </div>
  </div>
);

const BinanceTermsDiagram = () => {
  const [activeTerm, setActiveTerm] = useState(0);
  const terms = [
    {
      title: "Spot Trading",
      icon: "💱",
      desc: "En basit alım satım. \"1 BTC al, 1 BTC sat.\" Elindeki parayla alırsın, elindeki coini satarsın. Borç yok, kaldıraç yok. Yeni başlayanlar buradan başlamalı.",
      risk: "Düşük",
      riskColor: "#22c55e",
    },
    {
      title: "Futures (Vadeli İşlem)",
      icon: "📈",
      desc: "Fiyatın yükseleceğine (Long) veya düşeceğine (Short) bahis yaparsın. Kaldıraç kullanabilirsin: 10x kaldıraç = 100$'la 1000$'lık pozisyon. Ama %10 ters giderse tüm paran gider (LİKİDASYON).",
      risk: "Çok Yüksek ☠️",
      riskColor: "#ef4444",
    },
    {
      title: "Margin Trading",
      icon: "🏦",
      desc: "Borsadan borç alarak trade edersin. Spot gibi ama kaldıraçlı. Cross Margin = tüm bakiyen teminat. Isolated Margin = sadece ayırdığın miktar teminat.",
      risk: "Yüksek",
      riskColor: "#f97316",
    },
    {
      title: "Order Türleri",
      icon: "📋",
      desc: "Market Order: Anlık fiyattan al/sat. Limit Order: 'BTC 90K'ya düşerse al.' Stop-Loss: 'BTC 80K'nın altına düşerse sat' (zarar durdur). Take-Profit: Kâr hedefine ulaşınca otomatik sat.",
      risk: "—",
      riskColor: "#94a3b8",
    },
    {
      title: "Staking",
      icon: "🔒",
      desc: "Coinlerini kilitle, faiz kazan. PoS coinlerde (ETH, SOL, ADA) ağın güvenliğine katkı sağlarsın, karşılığında yıllık %3-15 arası ödül alırsın. Flexible = istediğin zaman çek. Locked = belirli süre kilitli.",
      risk: "Düşük-Orta",
      riskColor: "#eab308",
    },
    {
      title: "Earn / Savings",
      icon: "💰",
      desc: "Borsaya coin ödünç ver, faiz al. Flexible Savings = düşük faiz ama istediğin zaman çek. Fixed = yüksek faiz ama süre kilitli. Launchpool = yeni coin'lerin dağıtımına katıl.",
      risk: "Düşük-Orta",
      riskColor: "#eab308",
    },
    {
      title: "Çekim Ağı (Network)",
      icon: "🌐",
      desc: "Binance'ten cüzdanına coin çekerken DOĞRU AĞI SEÇ! Örnek: USDT çekerken ERC-20 (Ethereum, pahalı), TRC-20 (Tron, ucuz), BEP-20 (BSC, ucuz) seçenekleri var. YANLIŞ AĞ = PARA KAYBI!",
      risk: "⚠️ Kritik!",
      riskColor: "#ef4444",
    },
    {
      title: "Trading Pair (İşlem Çifti)",
      icon: "🔄",
      desc: "BTC/USDT = Bitcoin'i USDT karşılığında al/sat. ETH/BTC = Ethereum'u Bitcoin karşılığında al/sat. SOL/TRY = Solana'yı Türk Lirası karşılığında al/sat. Çift, neyi neyle takas ettiğini gösterir.",
      risk: "—",
      riskColor: "#94a3b8",
    },
  ];

  return (
    <div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {terms.map((t, i) => (
          <button key={i} onClick={() => setActiveTerm(i)} style={{
            background: activeTerm === i ? "#f7931a" : "#1e293b",
            color: activeTerm === i ? "#000" : "#cbd5e1",
            border: `1px solid ${activeTerm === i ? "#f7931a" : "#334155"}`,
            borderRadius: 8, padding: "8px 12px", cursor: "pointer",
            fontSize: 12, fontWeight: activeTerm === i ? "bold" : "normal",
            transition: "all 0.2s",
          }}>
            {t.icon} {t.title}
          </button>
        ))}
      </div>
      <div style={{ background: "#0f172a", border: "2px solid #f7931a", borderRadius: 12, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 18, fontWeight: "bold", color: "#f7931a" }}>
            {terms[activeTerm].icon} {terms[activeTerm].title}
          </div>
          <div style={{ fontSize: 12, padding: "4px 10px", borderRadius: 20, background: terms[activeTerm].riskColor + "22", color: terms[activeTerm].riskColor, fontWeight: "bold" }}>
            Risk: {terms[activeTerm].risk}
          </div>
        </div>
        <div style={{ fontSize: 14, color: "#e2e8f0", lineHeight: 1.8 }}>{terms[activeTerm].desc}</div>
      </div>
    </div>
  );
};

const LayersDiagram = () => (
  <div>
    <svg viewBox="0 0 600 280" style={{ width: "100%", maxWidth: 600, display: "block", margin: "0 auto" }}>
      {/* Layer 1 */}
      <rect x="50" y="140" width="500" height="120" rx="16" fill="#1e293b" stroke="#f7931a" strokeWidth="2" />
      <text x="300" y="170" textAnchor="middle" fill="#f7931a" fontSize="15" fontWeight="bold">LAYER 1 — Ana Ağ (Temel Katman)</text>
      <text x="300" y="195" textAnchor="middle" fill="#cbd5e1" fontSize="11">Bitcoin, Ethereum, Solana, Cardano, Avalanche</text>
      <text x="300" y="215" textAnchor="middle" fill="#94a3b8" fontSize="10">Güvenlik sağlar ama yavaş ve pahalı olabilir</text>
      <text x="300" y="235" textAnchor="middle" fill="#94a3b8" fontSize="10">Bitcoin: ~7 işlem/sn | Ethereum: ~30 işlem/sn</text>
      {/* Layer 2 */}
      <rect x="80" y="20" width="200" height="100" rx="12" fill="#0c4a6e" stroke="#22d3ee" strokeWidth="2" />
      <text x="180" y="48" textAnchor="middle" fill="#22d3ee" fontSize="13" fontWeight="bold">LAYER 2</text>
      <text x="180" y="68" textAnchor="middle" fill="#7dd3fc" fontSize="10">Lightning Network (BTC)</text>
      <text x="180" y="84" textAnchor="middle" fill="#7dd3fc" fontSize="10">Polygon, Arbitrum (ETH)</text>
      <text x="180" y="100" textAnchor="middle" fill="#94a3b8" fontSize="9">Hızlı & ucuz işlemler</text>
      <rect x="320" y="20" width="200" height="100" rx="12" fill="#3b0764" stroke="#a855f7" strokeWidth="2" />
      <text x="420" y="48" textAnchor="middle" fill="#a855f7" fontSize="13" fontWeight="bold">UYGULAMALAR</text>
      <text x="420" y="68" textAnchor="middle" fill="#d8b4fe" fontSize="10">DeFi, NFT, GameFi</text>
      <text x="420" y="84" textAnchor="middle" fill="#d8b4fe" fontSize="10">dApp'ler (merkeziyetsiz uyg.)</text>
      <text x="420" y="100" textAnchor="middle" fill="#94a3b8" fontSize="9">Layer 1 veya 2 üzerinde çalışır</text>
      {/* Arrows */}
      <path d="M180 120 L180 138" fill="none" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrCyan)" />
      <path d="M420 120 L420 138" fill="none" stroke="#a855f7" strokeWidth="2" markerEnd="url(#arrPurp)" />
      <defs>
        <marker id="arrCyan" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#22d3ee" /></marker>
        <marker id="arrPurp" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#a855f7" /></marker>
      </defs>
    </svg>
    <div style={{ background: "#0f172a", border: "1px solid #f7931a33", borderRadius: 8, padding: "12px 16px", marginTop: 12, fontSize: 13, color: "#cbd5e1", lineHeight: 1.7 }}>
      <strong style={{ color: "#f7931a" }}>Analoji:</strong> Layer 1 = otoyol. Güvenli ama trafik olunca yavaşlar ve pahalanır.
      Layer 2 = otoyolun üzerindeki ekspres şerit. İşlemleri toplu halde Layer 1'e gönderir. Sonuç: hızlı ve ucuz.
    </div>
  </div>
);

const DeFiDiagram = () => (
  <div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
      {[
        {
          title: "🔄 DEX (Merkeziyetsiz Borsa)",
          desc: "Uniswap, PancakeSwap. Akıllı sözleşmeyle token takas. Likidite havuzları fiyatı belirler. LP (Liquidity Provider) olup fee kazanabilirsin.",
          color: "#22d3ee",
        },
        {
          title: "🏦 Lending (Borç Verme)",
          desc: "Aave, Compound. Coin'ini yatır, faiz kazan. Veya teminat koyup borç al. Flash Loan = tek işlemde al-kullan-geri öde (teminatsız).",
          color: "#a855f7",
        },
        {
          title: "🪙 Stablecoin",
          desc: "USDT, USDC = 1:1 dolara sabit. DAI = algoritmik. Volatiliteden kaçmak için kullanılır. Borsalardaki en yaygın trading çifti.",
          color: "#22c55e",
        },
        {
          title: "🖼️ NFT",
          desc: "Non-Fungible Token. Dijital sanat, oyun eşyası, koleksiyon. Her biri benzersiz (1 BTC = 1 BTC ama her NFT farklı). ERC-721 standardı.",
          color: "#f472b6",
        },
        {
          title: "🎮 GameFi / P2E",
          desc: "Play-to-Earn oyunlar. Oyun içi eşyalar NFT, para birimi token. Axie Infinity, StepN gibi. Çoğu sürdürülebilir değil.",
          color: "#fbbf24",
        },
        {
          title: "🏗️ DAO",
          desc: "Decentralized Autonomous Organization. Token sahipleri oy kullanır, karar alır. Şirket yönetimi gibi ama merkeziyetsiz.",
          color: "#f97316",
        },
      ].map((item, i) => (
        <div key={i} style={{ background: "#0f172a", border: `1px solid ${item.color}44`, borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 14, fontWeight: "bold", color: item.color, marginBottom: 8 }}>{item.title}</div>
          <div style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.7 }}>{item.desc}</div>
        </div>
      ))}
    </div>
    <div style={{ background: "#450a0a", border: "1px solid #ef444444", borderRadius: 8, padding: "12px 16px", marginTop: 16, fontSize: 12, color: "#fca5a5", lineHeight: 1.7 }}>
      <strong>⚠️ DeFi Riskleri:</strong> Akıllı sözleşme hataları (bug exploit), rug pull (proje sahibi parayı alıp kaçar),
      impermanent loss (LP'lerde fiyat değişimi zararı), ve phishing (sahte siteler).
      Bilmeden para yatırma — DYOR (Do Your Own Research)!
    </div>
  </div>
);

// ============== MAIN APP ==============

export default function CryptoGuide() {
  const [activeSection, setActiveSection] = useState("network");

  const renderContent = () => {
    switch (activeSection) {
      case "network": return <NetworkDiagram />;
      case "blockchain": return <BlockchainDiagram />;
      case "wallet": return <WalletDiagram />;
      case "transaction": return <TransactionDiagram />;
      case "mining": return <MiningDiagram />;
      case "exchange": return <ExchangeDiagram />;
      case "binance": return <BinanceTermsDiagram />;
      case "layers": return <LayersDiagram />;
      case "defi": return <DeFiDiagram />;
      default: return null;
    }
  };

  const current = sections.find(s => s.id === activeSection);

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'Fira Code', 'Source Code Pro', monospace",
      background: "#020617",
      color: "#e2e8f0",
      minHeight: "100vh",
      padding: "20px",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 28, fontWeight: "bold", color: "#f7931a", letterSpacing: 2 }}>₿ KRİPTO REHBERİ</div>
        <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Sıfırdan, görsellerle, Türkçe</div>
      </div>

      {/* Navigation */}
      <div style={{
        display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center",
        marginBottom: 24, maxWidth: 800, margin: "0 auto 24px",
      }}>
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
            background: activeSection === s.id ? "#f7931a" : "#0f172a",
            color: activeSection === s.id ? "#000" : "#94a3b8",
            border: `1.5px solid ${activeSection === s.id ? "#f7931a" : "#1e293b"}`,
            borderRadius: 10, padding: "10px 14px", cursor: "pointer",
            fontSize: 12, fontWeight: activeSection === s.id ? "bold" : "normal",
            transition: "all 0.25s ease",
            boxShadow: activeSection === s.id ? "0 0 12px #f7931a44" : "none",
          }}>
            {s.title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 20, fontWeight: "bold", color: "#f7931a" }}>{current?.title}</div>
          <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>{current?.subtitle}</div>
        </div>
        {renderContent()}
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", marginTop: 40, fontSize: 11, color: "#334155" }}>
        Interaktif öğeler üzerine tıkla / gel → detayları gör
      </div>
    </div>
  );
}
