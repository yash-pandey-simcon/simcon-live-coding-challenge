import styles from './ContentBlocks.module.css'

interface Block {
  id: string
  type: string
  content: Record<string, unknown>
}

interface ContentBlocksProps {
  blocks: Block[]
}

export default function ContentBlocks({ blocks }: ContentBlocksProps) {
  return (
    <section id="content-blocks" className={styles.contentBlocks}>
      <div className={styles.container}>
        {blocks.map((block) => {
          // Only handles simple block types
          switch (block.type) {
            case 'heading': {
              const { text } = block.content as {
                text: string
                level?: number
              }
              return (
                <h2 key={block.id} className={styles.heading}>
                  {text}
                </h2>
              )
            }

            case 'paragraph': {
              const { text } = block.content as { text: string }
              return (
                <p key={block.id} className={styles.paragraph}>
                  {text}
                </p>
              )
            }

            case 'image': {
              const { src, alt } = block.content as { src: string; alt: string }
              return (
                <img
                  key={block.id}
                  src={src}
                  alt={alt}
                  className={styles.image}
                />
              )
            }

            case 'columns':
            case 'container':
              console.warn(
                `Block type "${block.type}" with children is not supported yet`
              )
              return null

            default:
              console.warn(`Unknown block type: ${block.type}`)
              return null
          }
        })}
      </div>
    </section>
  )
}
