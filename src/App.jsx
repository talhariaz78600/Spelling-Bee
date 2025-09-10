import { useState } from 'react'
import './App.css'

// NYT Spelling Bee Data
const puzzleData = {
  date: "September 10, 2025",
  centerLetter: "R",
  outerLetters: ["A", "I", "P", "T", "U", "Y"],
  answers: {
    4: ["AIRY", "ARIA", "ARTY", "AURA", "PAIR", "PART", "PRAT", "PRAY", "PURR", "RAPT", "TARP", "TART", "TRAP", "TRAY", "TRIP", "YURT"],
    5: ["APART", "ARRAY", "ATRIA", "ATTAR", "PARRY", "PARTY", "RAITA", "RATTY", "RUTTY", "TAPIR", "TARRY", "TIARA", "TRAIT"],
    6: ["APIARY", "IRRUPT", "PAPYRI", "PARITY", "PURITY", "RARITY", "TARTAR", "TRIPPY"],
    7: ["APPARAT", "PARTITA", "RATATAT", "RATTRAP"],
    9: ["PITUITARY"]
  },
  pangrams: ["PITUITARY"]
};

// Hexagon Component for letter display
const HexagonLetter = ({ letter, isCenter = false, position = {} }) => {
  const hexagonClip = "polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0% 50%)";
  
  return (
    <div 
      className={`absolute w-20 h-20 flex items-center justify-center ${isCenter ? 'z-10' : 'transition-all group'}`}
      style={position}
    >
      {isCenter ? (
        <div 
          className="w-full h-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center shadow-lg"
          style={{ clipPath: hexagonClip }}
        >
          <span className="text-3xl font-bold text-yellow-900">{letter}</span>
        </div>
      ) : (
        <>
          <div 
            className="absolute inset-0 bg-yellow-300 group-hover:bg-yellow-400 shadow-md group-hover:shadow-lg"
            style={{ clipPath: hexagonClip }}
          ></div>
          <div 
            className="absolute inset-0.5 bg-gray-100 group-hover:bg-white flex items-center justify-center"
            style={{ clipPath: hexagonClip }}
          >
            <span className="text-xl font-bold text-gray-700">{letter}</span>
          </div>
        </>
      )}
    </div>
  );
};

function App() {
  return (
    <div className="relative container mx-auto px-4 py-16 pb-20 space-y-20">
      {/* Today's NYT Spelling Bee Answers Section */}
      <section className="space-y-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Today's NYT Spelling Bee Answers</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full mx-auto"></div>
        </div>
        
        <div className="rounded-xl w-full max-w-lg mx-auto bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl">
          <div className="flex flex-col space-y-1.5 p-6 text-center pb-6">
            <h3 className="tracking-tight text-xl font-bold text-gray-800">NYT Spelling Bee - {puzzleData.date}</h3>
          </div>
          
          <div className="p-6 pt-0">
            <div className="flex flex-col items-center space-y-8">
              <div className="relative w-80 h-72 flex items-center justify-center">
                {/* Center letter */}
                <HexagonLetter letter={puzzleData.centerLetter} isCenter={true} />
                
                {/* Outer letters positioned in hexagon */}
                <HexagonLetter 
                  letter={puzzleData.outerLetters[0]} 
                  position={{ left: 'calc(50% + 0px - 40px)', top: 'calc(50% + -75px - 40px)' }} 
                />
                <HexagonLetter 
                  letter={puzzleData.outerLetters[1]} 
                  position={{ left: 'calc(50% + 65px - 40px)', top: 'calc(50% + -38px - 40px)' }} 
                />
                <HexagonLetter 
                  letter={puzzleData.outerLetters[2]} 
                  position={{ left: 'calc(50% + 65px - 40px)', top: 'calc(50% + 38px - 40px)' }} 
                />
                <HexagonLetter 
                  letter={puzzleData.outerLetters[3]} 
                  position={{ left: 'calc(50% + 0px - 40px)', top: 'calc(50% + 75px - 40px)' }} 
                />
                <HexagonLetter 
                  letter={puzzleData.outerLetters[4]} 
                  position={{ left: 'calc(50% + -65px - 40px)', top: 'calc(50% + 38px - 40px)' }} 
                />
                <HexagonLetter 
                  letter={puzzleData.outerLetters[5]} 
                  position={{ left: 'calc(50% + -65px - 40px)', top: 'calc(50% + -38px - 40px)' }} 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pangram Hints Section */}
      <section className="space-y-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Pangram Hints</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Need help finding those special pangram words in today's puzzle? Our comprehensive spelling bee answers guide provides helpful pangram hints to boost your solving success.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full mx-auto mt-4"></div>
        </div>
        
        <div className="rounded-xl w-full max-w-lg mx-auto bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl">
          <div className="flex flex-col space-y-1.5 p-6 text-center pb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl mb-4">
              <span className="text-xl font-bold text-white">⭐</span>
            </div>
            <h3 className="tracking-tight text-xl font-bold text-gray-800">Pangram Hints</h3>
            <p className="text-sm text-gray-600 mt-2">1 pangram available • Words using all 7 letters</p>
          </div>
          
          <div className="p-6 pt-0 space-y-6">
            <div className="space-y-4">
              <div className="relative p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl">
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">1</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 flex-wrap">
                    <div className="w-8 h-8 border-2 rounded flex items-center justify-center font-mono font-bold text-sm transition-all duration-300 border-yellow-400 bg-yellow-100 text-yellow-900">P</div>
                    {Array(8).fill(0).map((_, i) => (
                      <div key={i} className="w-8 h-8 border-2 rounded flex items-center justify-center font-mono font-bold text-sm transition-all duration-300 border-gray-300 bg-gray-100 text-gray-500">*</div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-yellow-700 font-medium">9 letters</span>
                    <button className="inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors rounded-md text-xs w-8 h-8 p-0 border border-yellow-300 hover:bg-yellow-100 hover:border-yellow-400">👁️</button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors h-10 rounded-md px-8 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 shadow-lg text-white">
                <span className="mr-2">🌟</span>Reveal All
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Spelling Bee Answers Section */}
      <section className="space-y-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Complete Spelling Bee Answers</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Complete list of all 42 valid NYT Spelling Bee answers, organized by word length and including 1 pangrams. Perfect for checking your progress or discovering missed words.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent rounded-full mx-auto mt-4"></div>
        </div>
        
        <div className="w-full max-w-4xl mx-auto space-y-6">
          {Object.entries(puzzleData.answers).map(([length, words]) => (
            <div key={length} className="rounded-xl border bg-white shadow">
              <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="font-semibold tracking-tight text-lg">{length}-letter answers ({words.length} total)</h3>
              </div>
              <div className="p-6 pt-0">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                  {words.map((word, index) => (
                    <span 
                      key={index} 
                      className={`px-2 py-1 rounded text-sm text-center ${
                        puzzleData.pangrams.includes(word) 
                          ? 'bg-yellow-100 text-yellow-800 font-semibold border border-yellow-300'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          
          {/* Puzzle Statistics */}
          <div className="rounded-xl border bg-white shadow">
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="font-semibold tracking-tight text-lg">Puzzle Statistics</h3>
            </div>
            <div className="p-6 pt-0">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">42</div>
                  <div className="text-sm text-gray-500">Total Answers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">1</div>
                  <div className="text-sm text-gray-500">Pangrams</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">4</div>
                  <div className="text-sm text-gray-500">Min Length</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">9</div>
                  <div className="text-sm text-gray-500">Max Length</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore More Puzzles Section */}
      <section className="text-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-100 shadow-xl p-8 max-w-2xl mx-auto">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Explore More Puzzles</h3>
            <p className="text-gray-600">Check out yesterday's NYT Spelling Bee answers or browse all historical spelling bee answers solutions</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors border bg-white shadow-sm hover:bg-gray-50 h-10 rounded-md text-lg px-6 py-3 border-blue-300 text-blue-700 hover:border-blue-400">
              <span className="mr-2">⏮️</span>Yesterday's Answers
            </button>
            <button className="inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors text-white h-10 rounded-md text-lg px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg">
              <span className="mr-2">📚</span>All Puzzle History
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
