import styles from './MobileMenu.module.css'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <nav className={styles.mobileMenu}>
      <ul className={styles.menuList}>
        <li><a href="#features" onClick={onClose}>Features</a></li>
        <li><a href="#testimonials" onClick={onClose}>Testimonials</a></li>
        <li><a href="#pricing" onClick={onClose}>Pricing</a></li>
        <li><a href="#contact" onClick={onClose}>Contact</a></li>
      </ul>
    </nav>
  )
}
