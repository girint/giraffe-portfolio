import { useState } from 'react'

// 이메일 복사
export function CopyEmail({ email, label }: { email: string; label: string }) {
  const [copied, setCopied] = useState(false)

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // 복사가 막힌 환경에서는 주소가 담긴 창을 띄워 직접 복사하게 해요
      window.prompt('이메일 주소를 복사해 주세요', email)
      return
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <span className="copy-email">
      <button type="button" className="copy-email-button" onClick={handleClick}>
        {label}
      </button>
      {copied && (
        <span className="copy-email-toast" role="status">
          복사됨 ✓ {email}
        </span>
      )}
    </span>
  )
}
