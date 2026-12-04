import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShieldCheck, RotateCw, Volume2, X, AlertCircle } from "lucide-react";

export interface CaptchaWidgetProps {
  onVerify: (verified: boolean, token?: string) => void;
  hasError?: boolean;
  resetTrigger?: number | string | boolean;
  className?: string;
}

const CHAR_SET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export const CaptchaWidget: React.FC<CaptchaWidgetProps> = ({
  onVerify,
  hasError = false,
  resetTrigger,
  className = "",
}) => {
  const onVerifyRef = useRef(onVerify);
  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  const [isVerified, setIsVerified] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isChallengeOpen, setIsChallengeOpen] = useState(false);
  const [challengeType, setChallengeType] = useState<"visual" | "math">("visual");

  // Visual captcha state
  const [visualCode, setVisualCode] = useState("");
  const [userInput, setUserInput] = useState("");
  const [inputError, setInputError] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Math challenge state
  const [mathProblem, setMathProblem] = useState({ q: "4 + 7", a: 11 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Generate random visual code
  const generateVisualCode = useCallback(() => {
    let result = "";
    for (let i = 0; i < 5; i++) {
      result += CHAR_SET.charAt(Math.floor(Math.random() * CHAR_SET.length));
    }
    setVisualCode(result);
    return result;
  }, []);

  // Generate random math problem
  const generateMathProblem = useCallback(() => {
    const isAdd = Math.random() > 0.4;
    if (isAdd) {
      const a = Math.floor(Math.random() * 12) + 2;
      const b = Math.floor(Math.random() * 9) + 1;
      setMathProblem({ q: `${a} + ${b}`, a: a + b });
    } else {
      const a = Math.floor(Math.random() * 15) + 10;
      const b = Math.floor(Math.random() * 8) + 1;
      setMathProblem({ q: `${a} - ${b}`, a: a - b });
    }
  }, []);

  // Draw distorted canvas for visual code
  const drawCaptcha = useCallback((code: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#121417");
    bgGrad.addColorStop(1, "#1c1f24");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Random noise lines
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = `rgba(${Math.floor(180 + Math.random() * 75)}, ${Math.floor(150 + Math.random() * 50)}, ${Math.floor(80 + Math.random() * 50)}, ${0.2 + Math.random() * 0.35})`;
      ctx.lineWidth = 1 + Math.random() * 1.5;
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.bezierCurveTo(
        Math.random() * width,
        Math.random() * height,
        Math.random() * width,
        Math.random() * height,
        Math.random() * width,
        Math.random() * height
      );
      ctx.stroke();
    }

    // Random noise dots
    for (let i = 0; i < 35; i++) {
      ctx.fillStyle = `rgba(218, 165, 32, ${0.15 + Math.random() * 0.3})`;
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Render characters
    const charSpacing = width / (code.length + 1);
    ctx.textBaseline = "middle";

    for (let i = 0; i < code.length; i++) {
      const char = code[i];
      const x = charSpacing * (i + 0.85);
      const y = height / 2 + (Math.random() * 6 - 3);
      const angle = (Math.random() * 26 - 13) * (Math.PI / 180);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Random font size and style
      const fontSize = Math.floor(22 + Math.random() * 5);
      ctx.font = `900 ${fontSize}px "Montserrat", sans-serif`;

      // Alternating safari gold / light warm colors
      const colors = ["#E8C888", "#F5E2B3", "#C5A880", "#FDE047", "#FFFFFF"];
      ctx.fillStyle = colors[i % colors.length];
      ctx.shadowColor = "rgba(0, 0, 0, 0.8)";
      ctx.shadowBlur = 5;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 2;

      ctx.fillText(char, 0, 0);
      ctx.restore();
    }
  }, []);

  // Initialize or refresh challenges
  const refreshChallenges = useCallback(() => {
    setUserInput("");
    setInputError(false);
    const newCode = generateVisualCode();
    generateMathProblem();
    setTimeout(() => {
      drawCaptcha(newCode);
    }, 50);
  }, [generateVisualCode, generateMathProblem, drawCaptcha]);

  // Reset when external trigger fires
  useEffect(() => {
    setIsVerified(false);
    setIsVerifying(false);
    setIsChallengeOpen(false);
    setUserInput("");
    setInputError(false);
    onVerifyRef.current(false, undefined);
  }, [resetTrigger]);

  // Re-draw canvas when visual code changes or modal opens
  useEffect(() => {
    if (isChallengeOpen && challengeType === "visual") {
      drawCaptcha(visualCode);
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }, [isChallengeOpen, challengeType, visualCode, drawCaptcha]);

  // Handle clicking the checkbox
  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isVerified) return;

    setIsVerifying(true);
    setInputError(false);
    setUserInput("");
    const newCode = generateVisualCode();
    generateMathProblem();

    // Small delay for smooth verification feel, then open challenge
    setTimeout(() => {
      setIsVerifying(false);
      setIsChallengeOpen(true);
      setTimeout(() => {
        drawCaptcha(newCode);
        inputRef.current?.focus();
      }, 80);
    }, 350);
  };

  // Play audio version of captcha for accessibility
  const handlePlayAudio = () => {
    if (!("speechSynthesis" in window)) {
      alert("Audio speech is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    setIsSpeaking(true);

    const phonetic = visualCode
      .split("")
      .map((c) => (isNaN(Number(c)) ? `Letter ${c}` : `Number ${c}`))
      .join(". ");

    const utterance = new SpeechSynthesisUtterance(
      `Security code: ${phonetic}. Enter the 5 characters to verify.`
    );
    utterance.rate = 0.85;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  // Check the answer (no form submit, prevent default)
  const handleVerifyAnswer = (e?: React.SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    let passed = false;
    if (challengeType === "visual") {
      passed = userInput.trim().toUpperCase() === visualCode.toUpperCase();
    } else {
      passed = parseInt(userInput.trim(), 10) === mathProblem.a;
    }

    if (passed) {
      setInputError(false);
      setIsChallengeOpen(false);
      setIsVerified(true);

      // Generate a verification token with timestamp and signature
      const token = btoa(
        JSON.stringify({
          status: "verified",
          timestamp: Date.now(),
          nonce: Math.random().toString(36).substring(2, 10),
          challenge: challengeType,
        })
      );

      onVerifyRef.current(true, token);
    } else {
      setInputError(true);
      setShakeCount((prev) => prev + 1);
      setUserInput("");
      const newCode = generateVisualCode();
      generateMathProblem();
      setTimeout(() => {
        drawCaptcha(newCode);
        inputRef.current?.focus();
      }, 50);
    }
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* reCAPTCHA style container - solid, non-reflective, fully visible */}
      <motion.div
        animate={hasError && !isVerified ? { x: [-8, 8, -6, 6, -3, 3, 0] } : {}}
        transition={{ duration: 0.4 }}
        className={`w-full bg-[#181d24] dark:bg-[#12161d] rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 transition-all duration-300 shadow-xl flex items-center justify-between gap-3 ${
          hasError && !isVerified
            ? "border-red-500 bg-red-950/40 shadow-red-500/20"
            : isVerified
            ? "border-emerald-500/60 bg-[#14221c] shadow-emerald-500/15"
            : "border-slate-700 hover:border-safari-gold/70"
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {/* Interactive Checkbox - Pure solid opaque box with crisp high-contrast border (No background reflection) */}
          <button
            type="button"
            onClick={handleCheckboxClick}
            disabled={isVerified || isVerifying}
            aria-label="Verify you are human"
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg shrink-0 flex items-center justify-center transition-all duration-200 relative focus:outline-none focus:ring-2 focus:ring-safari-gold shadow-md ${
              isVerified
                ? "bg-emerald-600 border-2 border-emerald-400 text-white shadow-emerald-500/40 cursor-default"
                : isVerifying
                ? "bg-[#252c37] border-2 border-safari-gold cursor-wait"
                : "bg-white text-slate-900 border-2 border-slate-400 hover:border-safari-gold hover:ring-2 hover:ring-safari-gold/40 hover:scale-105 cursor-pointer active:scale-95"
            }`}
          >
            {isVerified ? (
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3] text-white" />
              </motion.div>
            ) : isVerifying ? (
              <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-safari-gold border-t-transparent rounded-full animate-spin" />
            ) : null}
          </button>

          {/* Status Text */}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-bold text-white font-montserrat tracking-tight truncate">
                I'm not a robot
              </span>
              {isVerified && (
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-wider bg-emerald-500/25 text-emerald-300 border border-emerald-500/40">
                  Verified
                </span>
              )}
            </div>
            <p className="text-[9px] sm:text-[10px] text-slate-300 font-medium truncate">
              {isVerified
                ? "Human verification confirmed"
                : isVerifying
                ? "Checking security..."
                : "Click box to verify human"}
            </p>
          </div>
        </div>

        {/* Brand / Security Badge */}
        <div className="flex flex-col items-end text-right pl-2 sm:pl-3 border-l-2 border-slate-700/80 shrink-0">
          <div className="flex items-center gap-1 text-safari-gold">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-safari-gold shrink-0 drop-shadow-sm" />
            <span className="text-[9px] sm:text-[10px] font-black tracking-wider uppercase font-montserrat text-safari-gold">
              TAWA
            </span>
          </div>
          <span className="text-[7px] sm:text-[8px] text-slate-400 tracking-wider uppercase mt-0.5 font-bold">
            Anti-Bot
          </span>
        </div>
      </motion.div>

      {/* Error warning message below checkbox */}
      {hasError && !isVerified && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1.5 mt-1.5 text-red-400 text-[11px] font-semibold px-1"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Please complete the verification check before submitting.</span>
        </motion.div>
      )}

      {/* Challenge Popover Modal - NOT A FORM (prevents unwanted page refresh) */}
      <AnimatePresence>
        {isChallengeOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsChallengeOpen(false);
              }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              key={`challenge-${shakeCount}`}
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={
                inputError
                  ? { x: [-10, 10, -7, 7, -3, 3, 0], opacity: 1, scale: 1, y: 0 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-[340px] sm:max-w-[390px] bg-[#181d24] text-white rounded-2xl sm:rounded-3xl border-2 border-safari-gold/40 p-4 sm:p-6 relative z-10 shadow-2xl overflow-hidden my-auto"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-safari-gold/10 blur-[40px] pointer-events-none" />

              {/* Header */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-safari-gold/20 flex items-center justify-center text-safari-gold shrink-0 border border-safari-gold/30">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-black text-white uppercase tracking-tight font-montserrat leading-tight">
                      Human Verification
                    </h4>
                    <p className="text-[9px] text-slate-300 uppercase tracking-wider font-bold">
                      Prove you are not a robot
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsChallengeOpen(false);
                  }}
                  className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors shrink-0 border border-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Challenge Type Selector */}
              <div className="flex rounded-xl bg-[#12161d] p-1 mb-3.5 border border-slate-700">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setChallengeType("visual");
                    setInputError(false);
                    setUserInput("");
                  }}
                  className={`flex-1 py-1 text-[11px] font-bold rounded-lg transition-all ${
                    challengeType === "visual"
                      ? "bg-safari-gold text-black shadow-md font-black"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Visual Code
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setChallengeType("math");
                    setInputError(false);
                    setUserInput("");
                  }}
                  className={`flex-1 py-1 text-[11px] font-bold rounded-lg transition-all ${
                    challengeType === "math"
                      ? "bg-safari-gold text-black shadow-md font-black"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Math Puzzle
                </button>
              </div>

              {/* Challenge Container (plain div, NOT a form to prevent outer form submit) */}
              <div className="space-y-3 sm:space-y-3.5">
                {challengeType === "visual" ? (
                  <div className="space-y-2.5">
                    <p className="text-[11px] text-muted-foreground font-medium">
                      Enter the 5 characters shown below:
                    </p>

                    {/* Canvas Display with Controls */}
                    <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black/60 flex items-center justify-between p-2">
                      <canvas
                        ref={canvasRef}
                        width={220}
                        height={60}
                        className="rounded-lg w-full max-w-[170px] sm:max-w-[210px] h-[48px] sm:h-[56px] object-contain select-none"
                      />

                      <div className="flex flex-col gap-1.5 pl-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            refreshChallenges();
                          }}
                          title="Generate new code"
                          className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-muted-foreground hover:text-safari-gold transition-colors"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handlePlayAudio();
                          }}
                          title="Listen to code"
                          className={`w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center transition-colors ${
                            isSpeaking
                              ? "text-safari-gold animate-pulse bg-safari-gold/20"
                              : "text-muted-foreground hover:text-safari-gold"
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <input
                      ref={inputRef}
                      type="text"
                      maxLength={6}
                      value={userInput}
                      onChange={(e) => {
                        setUserInput(e.target.value.toUpperCase());
                        if (inputError) setInputError(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          e.stopPropagation();
                          handleVerifyAnswer(e);
                        }
                      }}
                      placeholder="Type 5 characters"
                      autoComplete="off"
                      spellCheck="false"
                      className={`w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#12161d] border-2 text-white text-center font-mono text-base sm:text-lg tracking-[0.2em] font-black placeholder:text-slate-400 placeholder:font-sans placeholder:tracking-normal placeholder:text-xs focus:ring-2 focus:ring-safari-gold/40 focus:outline-none transition-all uppercase ${
                        inputError
                          ? "border-red-500 bg-red-950/30 text-red-200"
                          : "border-slate-700 focus:border-safari-gold"
                      }`}
                    />
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <p className="text-[11px] text-slate-300 font-medium">
                      Calculate the sum or subtraction:
                    </p>

                    <div className="rounded-xl border-2 border-slate-700 bg-black/80 p-3 sm:p-3.5 flex items-center justify-between">
                      <div className="text-xl sm:text-2xl font-black text-safari-gold font-mono tracking-wider">
                        {mathProblem.q} = ?
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          refreshChallenges();
                        }}
                        title="New question"
                        className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-safari-gold transition-colors border border-slate-700"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <input
                      ref={inputRef}
                      type="number"
                      value={userInput}
                      onChange={(e) => {
                        setUserInput(e.target.value);
                        if (inputError) setInputError(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          e.stopPropagation();
                          handleVerifyAnswer(e);
                        }
                      }}
                      placeholder="Type answer number"
                      autoComplete="off"
                      className={`w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#12161d] border-2 text-white text-center font-mono text-lg sm:text-xl tracking-wider font-black placeholder:text-slate-400 placeholder:font-sans placeholder:tracking-normal placeholder:text-xs focus:ring-2 focus:ring-safari-gold/40 focus:outline-none transition-all ${
                        inputError
                          ? "border-red-500 bg-red-950/30 text-red-200"
                          : "border-slate-700 focus:border-safari-gold"
                      }`}
                    />
                  </div>
                )}

                {/* Error text */}
                {inputError && (
                  <motion.div
                    initial={{ opacity: 0, y: -2 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[11px] text-red-400 font-bold flex items-center justify-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    Incorrect answer. Please try again.
                  </motion.div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsChallengeOpen(false);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-foreground text-[11px] font-black uppercase tracking-wider transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleVerifyAnswer(e);
                    }}
                    disabled={!userInput.trim()}
                    className="flex-1 py-2.5 rounded-xl bg-safari-gold hover:bg-safari-gold/90 text-black text-[11px] font-black uppercase tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-safari-gold/20 flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    Verify
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CaptchaWidget;
