import { Tile } from "./components/Tile"
import Flag from './assets/download.png'
import ImgWin from './assets/image.png';
import { useState } from "react"
import { generateBoard } from "./utils/generateBoard";

function App() {
  const [currentWin, setCurrentWin] = useState(0);
  const [board, setBoard] = useState(Array(25).fill(null));
  const [revealedTiles, setRevealedTiles] = useState<number[]>([]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameActive, setIsGameActive] = useState(false);
  const [minesCount, setMinesCount] = useState(1);
  const [betAmount, setBetAmount] = useState("");
  const isBetEnabled = betAmount !== "" && Number(betAmount) > 0;

  const [showWinPopup, setShowWinPopup] = useState(false);
  const handleBet = () => {
    setBoard(generateBoard(minesCount));
    setRevealedTiles([]);
    setIsGameOver(false);
    setIsGameActive(true);
    setCurrentWin(0);
  };

  const handleCashOut = () => {
    setIsGameActive(false);
    setShowWinPopup(true);
    setTimeout(() => {
      setShowWinPopup(false);
      setRevealedTiles([]);
      setCurrentWin(0);
      setMinesCount(1);
      setBetAmount("")
    }, 4000);
  };
  console.log('Board:', board);
  return (
    <>
      <div className="bg-black flex items-center justify-center p-0 md:p-4 min-h-screen">
        <div className="transition-all duration-300 ease-in-out max-w-300 w-full m-auto rounded-lg overflow-hidden bg-[#121418]">
          {/* Main Container: Mobile is column-reverse to put game on top, Desktop is row */}
          <div className="relative flex flex-col-reverse lg:flex-row">
            {/* Sidebar Section */}
            <div className="w-full lg:max-w-90 p-2 border-t lg:border-t-0 lg:border-r border-[#23272c] bg-[#121418] z-10 flex flex-col">
              {/* Amount Header */}
              <div className="flex justify-start items-center gap-2 mb-1">
                <span className="text-[14px] text-gray-400 font-bold">Amount</span>
                <svg className="icon size-4" viewBox="0 0 32 32" style={{ fill: "rgb(119, 23, 255)" }}>
                  <path d="M12.926 30c-6.034 0-10.925-4.892-10.925-10.925v-6.149c0-6.034 4.892-10.925 10.925-10.925h6.149c6.033 0 10.925 4.892 10.925 10.925v6.149c0 6.034-4.892 10.925-10.925 10.925h-6.149zM12.926 27.62h6.149c4.721 0 8.546-3.827 8.546-8.546v-6.149c0-4.721-3.827-8.546-8.546-8.546h-6.149c-4.721 0-8.546 3.827-8.546 8.546v6.149c0 4.721 3.827 8.546 8.546 8.546zM16.001 12.841c-0.713 0-1.303-0.53-1.396-1.217l-0.012-0.191v-0.090c0-0.778 0.631-1.409 1.409-1.409 0.713 0 1.303 0.53 1.396 1.217l0.012 0.191v0.090c0 0.778-0.631 1.409-1.409 1.409zM16.001 22.874c-0.713 0-1.303-0.53-1.396-1.217l-0.012-0.191v-6.047c0-0.778 0.631-1.409 1.409-1.409 0.713 0 1.303 0.53 1.396 1.217l0.012 0.191v6.047c0 0.779-0.631 1.409-1.409 1.409z">
                  </path>
                </svg>
              </div>

              {/* Amount Input Section */}
              <div className="bg-[#1a1d22] p-0.75 pl-2 flex justify-between gap-2 items-center border border-[#24272f] rounded-[7px]">
                <div className="flex justify-start items-center gap-2">
                  <div className="w-5 h-5 shrink-0">
                    <img alt="INR" src={Flag} className="w-full h-full object-contain" />
                  </div>
                  <div className="inputBox">
                    <input
                      className="bg-transparent text-white px-1 text-[14px] font-bold w-full outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      type="number"
                      placeholder="0"
                      disabled={isGameActive}
                      value={betAmount}
                      onChange={(e) => setBetAmount(e.target.value)}
                    />
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-end items-center gap-1">
                  <div className="flex justify-end items-center gap-1">
                    <button
                      disabled={isGameActive}
                      onClick={() => setBetAmount(prev => (Number(prev) / 2).toString())}
                      className="h-8 px-3 text-[14px] bg-[#23272c] font-bold rounded-md text-[#b3bec1] hover:text-white"
                    >
                      1/2
                    </button>
                    <button
                      disabled={isGameActive}
                      onClick={() => setBetAmount(prev => (Number(prev) * 2).toString())}
                      className="h-8 px-3 text-[14px] bg-[#23272c] font-bold rounded-md text-[#b3bec1] hover:text-white"
                    >
                      2×
                    </button>
                    {/* Stepper Buttons... */}
                  </div>
                  <button className="h-8 w-8 bg-[#23272c] font-bold rounded-md flex flex-col justify-center items-center text-[#b3bec1]">
                    <svg stroke="currentColor" fill="currentColor" viewBox="0 0 512 512" className="w-3 h-3"><path d="M256 217.9L383 345c9.4 9.4 24.6 9.4 33.9 0 9.4-9.4 9.3-24.6 0-34L273 167c-9.1-9.1-23.7-9.3-33.1-.7L95 310.9c-4.7 4.7-7 10.9-7 17s2.3 12.3 7 17c9.4 9.4 24.6 9.4 33.9 0l127.1-127z"></path></svg>
                    <svg stroke="currentColor" fill="currentColor" viewBox="0 0 512 512" className="w-3 h-3 -mt-0.5"><path d="M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"></path></svg>
                  </button>
                </div>
              </div>

              {/* Quick Amount */}
              <div className="mt-2 flex justify-between gap-1">
                {["10", "100", "1.0k", "10.0k"].map((val) => {
                  // Mapping the display string to an actual number value
                  const numericValues: Record<string, string> = {
                    "10": "10",
                    "100": "100",
                    "1.0k": "1000",
                    "10.0k": "10000"
                  };

                  return (
                    <button
                      key={val}
                      disabled={isGameActive}
                      onClick={() => setBetAmount(numericValues[val])}
                      className="flex-1 py-2 text-center text-gray-500 font-bold text-[13px] rounded-md bg-[#1a1d22] cursor-pointer hover:bg-[#23272c] hover:text-white transition-colors"
                    >
                      {val}
                    </button>
                  );
                })}
              </div>

              {/* Mines Section */}
              <div className="my-4">
                <span className="text-[14px] font-bold mb-2 text-[#b3bec1] block">Mines</span>
                <div className="bg-[#23272c] rounded-md px-3 py-3">
                  <div className="flex justify-between items-center mb-2 gap-x-3">
                    <span className="text-[14px] font-bold text-[#b3bec1]">{minesCount}</span>
                    <input
                      type="range"
                      className="mines-range"
                      min="1"
                      max="24"
                      value={minesCount}
                      disabled={isGameActive}
                      onChange={(e) => setMinesCount(Number(e.target.value))}
                      style={{
                        background: `linear-gradient(to right, 
                        #7717ff 0%, 
                        #7717ff ${((minesCount - 1) / 21) * 100}%, 
                        #2f3237 ${((minesCount - 1) / 21) * 100}%, 
                        #2f3237 100%)`
                      }}
                    />
                    <span className="text-[14px] font-bold text-[#b3bec1]">24</span>
                  </div>

                </div>
              </div>

              {/* Bet Button & Demo Note */}
              <div className="flex flex-col gap-3">
                {!isGameActive || isGameOver ? (
                  <>
                    <button
                      disabled={!isBetEnabled}
                      onClick={handleBet}
                      className={`cursor-pointer text-white rounded-lg w-full py-3.5 text-[14px] font-bold transition-all duration-200 ${isBetEnabled
                        ? "bg-linear-to-r from-[#7717ff] to-[#9347ff] shadow-[0_0_12px_#7717ff4f] opacity-100"
                        : "bg-[#7717ff] opacity-[.4] cursor-not-allowed"
                        }`}
                      type="button"
                    >
                      Bet
                    </button>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col gap-3">
                      <button className="cursor-pointer text-white bg-[#23272c] flex items-center justify-center gap-2 rounded-lg w-full py-3.5 text-[14px] font-bold">
                        <svg viewBox="0 0 32 32" width="20" height="20" fill="currentColor"><path d="M8.427 6.68c-1.592.306-1.85.554-2.168 2.081-.318-1.527-.576-1.775-2.167-2.08 1.591-.306 1.85-.554 2.167-2.081.318 1.527.576 1.775 2.168 2.08m7.007-.221c-1.352-.864-1.715-.864-3.065 0 .9-1.298.9-1.646 0-2.943 1.352.864 1.714.864 3.065 0-.9 1.297-.9 1.646 0 2.943M8.38 15.488c-1.353-.864-1.715-.864-3.066 0 .9-1.298.9-1.646 0-2.942 1.353.864 1.715.864 3.066 0-.9 1.296-.9 1.646 0 2.942m11-4.676c-1.201-.77-1.528-.77-2.728 0 .801-1.154.801-1.467 0-2.62 1.202.77 1.528.77 2.728 0-.8 1.154-.8 1.466 0 2.62M10.469 9.194l-.416.4c-.459.44-.459 1.155 0 1.595l9.145 8.78c.459.44 1.203.44 1.662 0l.416-.4c.46-.44.46-1.155 0-1.596l-9.145-8.779a1.21 1.21 0 0 0-1.662 0"></path></svg>
                        <span>Pick a Tile Randomly</span>
                      </button>
                      <button
                        onClick={handleCashOut}
                        className="cursor-pointer bg-linear-to-l from-[#fbd765] to-[#ef9e3f] rounded-lg w-full py-3.5 text-black text-[14px] font-bold">
                        <div className="flex justify-center gap-2 items-center">
                          <span>Cash out</span>
                          <img alt="INR" src={Flag} className="w-4.5" />
                          <span>₹{revealedTiles.length > 0 ? currentWin : "0.00"}</span>
                        </div>
                      </button>
                    </div>
                  </>
                )}
                <div className="rounded-lg px-2 py-1 flex items-center gap-2 justify-center" style={{ background: "rgba(119, 23, 255, 0.11)" }}>
                  <svg className="icon size-4" viewBox="0 0 32 32" style={{ fill: "rgb(179, 190, 193)" }}>
                    <path d="M12.926 30c-6.034 0-10.925-4.892-10.925-10.925v-6.149c0-6.034 4.892-10.925 10.925-10.925h6.149c6.033 0 10.925 4.892 10.925 10.925v6.149c0 6.034-4.892 10.925-10.925 10.925h-6.149zM12.926 27.62h6.149c4.721 0 8.546-3.827 8.546-8.546v-6.149c0-4.721-3.827-8.546-8.546-8.546h-6.149c-4.721 0-8.546 3.827-8.546 8.546v6.149c0 4.721 3.827 8.546 8.546 8.546zM16.001 12.841c-0.713 0-1.303-0.53-1.396-1.217l-0.012-0.191v-0.090c0-0.778 0.631-1.409 1.409-1.409 0.713 0 1.303 0.53 1.396 1.217l0.012 0.191v0.090c0 0.778-0.631 1.409-1.409 1.409zM16.001 22.874c-0.713 0-1.303-0.53-1.396-1.217l-0.012-0.191v-6.047c0-0.778 0.631-1.409 1.409-1.409 0.713 0 1.303 0.53 1.396 1.217l0.012 0.191v6.047c0 0.779-0.631 1.409-1.409 1.409z">
                    </path>
                  </svg>
                  <span className="text-(--color-lightGray) text-[14px] font-semibold">
                    Betting with $0 will enter demo mode.
                  </span>
                </div>

              </div>

              {/* Actions */}


              {/* Wallet Section (Desktop) */}
              <div className="hidden lg:flex justify-between items-center mt-auto py-2 border-[#23272c]">
                <span className="text-white text-[18px] font-bold">₹9988.00</span>
                <button className="cursor-pointer text-white bg-linear-to-r from-[#7717ff] to-[#9347ff] shadow-[0_0_12px_#7717ff4f,inset_0_-2px_#470f97] hover:brightness-110 active:scale-95 transition-all w-25 rounded-lg p-2.5 text-[14px] font-bold " type="button">
                  Deposit
                </button>
              </div>
            </div>

            {/* Game Area Section */}
            <div className="relative flex-1 bg-[#0f1114] flex flex-col items-center justify-center p-4 min-h-112.5 lg:min-h-150">
              <div className="grid grid-cols-5 gap-2 w-full max-w-120 aspect-square p-4 rounded-xl bg-[#1a1d22]">
                {board.map((item, index) => (
                  <Tile
                    key={index}
                    content={item}
                    isRevealed={revealedTiles.includes(index)}
                    isGameOver={isGameOver}
                    onClick={() => {
                      if (!isGameActive || isGameOver || revealedTiles.includes(index)) return;
                      const newRevealed = [...revealedTiles, index];
                      setRevealedTiles(newRevealed);
                      if (item === "bomb") {
                        setIsGameOver(true);
                        setCurrentWin(0);
                      } else {
                        const totalTiles = 25;
                        const diamondsFound = newRevealed.length;
                        const multiplier = (totalTiles - (diamondsFound - 1)) / (totalTiles - (diamondsFound - 1) - minesCount);

                        setCurrentWin(prev => {
                          const base = prev === 0 ? Number(betAmount) : prev;
                          return parseFloat((base * multiplier).toFixed(2));
                        });
                      }
                    }}
                  />
                ))}
              </div>

              {/* Wallet Section (Mobile Only - Sticky style) */}
              <div className="lg:hidden w-full flex justify-between items-center mt-auto px-4">
                <span className="text-white text-[18px] font-bold">₹9988.00</span>
                <button className="cursor-pointer text-white bg-linear-to-r from-[#7717ff] to-[#9347ff] shadow-[0_0_12px_#7717ff4f,inset_0_-2px_#470f97] hover:brightness-110 active:scale-95 transition-all w-25 rounded-lg p-2.5 text-[14px] font-bold " type="button">
                  Deposit
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
      {showWinPopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-[#222730] border-2 border-[#fbd765] p-4 rounded-xl shadow-[0_0_50px_rgba(251,215,101,0.2)]">
            <img alt="win" src={ImgWin} className="flex object-contain" />
            <div className="flex items-center mt-3 gap-3 bg-[#323539] border border-[#23272c] rounded-lg px-6 py-3 w-full justify-center">
              <span className="text-white text-xl font-bold">₹{currentWin || betAmount}</span>
              <img alt="INR" src={Flag} className="w-6 h-6 object-contain" />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App