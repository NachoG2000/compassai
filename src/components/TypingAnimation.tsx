"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface Word {
  text: string;
  className?: string;
}

interface TypingAnimationProps {
  words: (string | Word)[];
  className?: string;
}

export function TypingAnimation({ words, className }: TypingAnimationProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  const getCurrentWord = (word: string | Word) => {
    if (typeof word === 'string') {
      return { text: word, className: '' }
    }
    return word
  }

  useEffect(() => {
    const currentWord = getCurrentWord(words[currentWordIndex])
    const timeoutVal = isDeleting ? 50 : 100

    const timeout = setTimeout(() => {
      if (!isDeleting && currentText === currentWord.text) {
        setTimeout(() => setIsDeleting(true), 1500)
        return
      }

      if (isDeleting && currentText === "") {
        setIsDeleting(false)
        setCurrentWordIndex((current) => (current + 1) % words.length)
        return
      }

      const newText = isDeleting
        ? currentText.slice(0, -1)
        : currentWord.text.slice(0, currentText.length + 1)

      setCurrentText(newText)
    }, timeoutVal)

    return () => clearTimeout(timeout)
  }, [currentText, currentWordIndex, isDeleting, words])

  const currentWord = getCurrentWord(words[currentWordIndex])

  return (
    <span className={cn("inline-block", className)}>
      <span className={currentWord.className}>{currentText}</span>
      <span className="animate-blink">|</span>
    </span>
  )
}

