import { isValidElement, memo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github-dark.css'

/**
 * Recursively extracts plain text from React children (e.g. rehype-highlight spans).
 */
function extractText(node) {
    if (typeof node === 'string' || typeof node === 'number') {
        return String(node)
    }
    if (Array.isArray(node)) {
        return node.map(extractText).join('')
    }
    if (isValidElement(node) && node.props?.children !== undefined) {
        return extractText(node.props.children)
    }
    return ''
}

const CodeBlock = ({ children }) => {
    const [copied, setCopied] = useState(false)

    const codeElement = isValidElement(children) ? children : null
    const className = codeElement?.props?.className || ''
    const languageMatch = className.match(/language-([\w-]+)/)
    const language = languageMatch ? languageMatch[1] : 'code'
    const rawCode = extractText(codeElement ? codeElement.props.children : children).replace(/\n$/, '')

    const handleCopy = async () => {
        if (!rawCode) return
        try {
            await navigator.clipboard.writeText(rawCode)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
        } catch {
            // Ignore clipboard errors in restricted contexts
        }
    }

    return (
        <div className="my-3 overflow-hidden rounded-xl border border-orange-500/20 bg-[#0b0a0d] shadow-lg shadow-black/40">
            <div className="flex items-center justify-between border-b border-zinc-800/90 bg-zinc-900/80 px-3.5 py-2">
                <span className="font-mono text-[11px] font-medium tracking-wide text-orange-300/90 lowercase">
                    {language}
                </span>
                <button
                    type="button"
                    onClick={handleCopy}
                    className="cursor-pointer rounded-lg border border-zinc-700/80 bg-zinc-800/80 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-200"
                >
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200 [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:font-mono [&_code]:text-xs [&_code]:text-inherit">
                {children}
            </pre>
        </div>
    )
}

const markdownComponents = {
    h1: ({ children }) => (
        <h1 className="mt-4 mb-2 text-lg font-bold tracking-tight text-zinc-100 first:mt-0">
            {children}
        </h1>
    ),
    h2: ({ children }) => (
        <h2 className="mt-4 mb-2 text-base font-semibold tracking-tight text-zinc-100 first:mt-0">
            {children}
        </h2>
    ),
    h3: ({ children }) => (
        <h3 className="mt-3 mb-1.5 text-sm font-semibold text-orange-100 first:mt-0">
            {children}
        </h3>
    ),
    p: ({ children }) => (
        <p className="my-2.5 leading-relaxed text-zinc-200 first:mt-0 last:mb-0">
            {children}
        </p>
    ),
    ul: ({ children }) => (
        <ul className="my-2.5 list-disc space-y-1.5 pl-5 text-zinc-200 marker:text-orange-400">
            {children}
        </ul>
    ),
    ol: ({ children }) => (
        <ol className="my-2.5 list-decimal space-y-1.5 pl-5 text-zinc-200 marker:font-medium marker:text-orange-400">
            {children}
        </ol>
    ),
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    strong: ({ children }) => (
        <strong className="font-semibold text-zinc-100">{children}</strong>
    ),
    a: ({ href, children }) => (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-400 underline decoration-orange-500/40 underline-offset-2 transition hover:text-orange-300"
        >
            {children}
        </a>
    ),
    blockquote: ({ children }) => (
        <blockquote className="my-3 rounded-r-xl border-l-2 border-orange-500/60 bg-orange-500/5 py-2 pr-4 pl-4 text-zinc-300 italic">
            {children}
        </blockquote>
    ),
    hr: () => <hr className="my-4 border-zinc-800" />,
    table: ({ children }) => (
        <div className="my-3 overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full border-collapse text-left text-xs">
                {children}
            </table>
        </div>
    ),
    thead: ({ children }) => (
        <thead className="border-b border-zinc-800 bg-zinc-900/90 text-orange-200">
            {children}
        </thead>
    ),
    th: ({ children }) => (
        <th className="px-3.5 py-2.5 font-semibold">{children}</th>
    ),
    td: ({ children }) => (
        <td className="border-t border-zinc-800/80 px-3.5 py-2 text-zinc-300">
            {children}
        </td>
    ),
    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
    code: ({ className, children, ...props }) => (
        <code
            className={`rounded-md border border-orange-500/20 bg-zinc-900/90 px-1.5 py-0.5 font-mono text-[0.85em] text-orange-300 ${className || ''}`}
            {...props}
        >
            {children}
        </code>
    ),
}

const MarkdownMessage = memo(({ content }) => {
    return (
        <div className="min-w-0 break-words text-sm">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={markdownComponents}
            >
                {content || ''}
            </ReactMarkdown>
        </div>
    )
})

MarkdownMessage.displayName = 'MarkdownMessage'

export default MarkdownMessage
