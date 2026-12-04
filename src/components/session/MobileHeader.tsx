import clsx from 'clsx'
import { IconMenuOutline20, IconNewChatOutline20 } from '../base/icons.js'
import { useTranslate } from '../../i18n/index.js'
import { newChat } from '../../services/chat/store.js'
import { IconButton } from '../base/IconButton.js'
import { openMobileSider } from '../sider/mobileSiderState.js'
import type { SiderSide } from '../sider/side.js'
import styles from './MobileHeader.module.css'

/** 移动端顶栏：菜单按钮打开侧边栏（右侧侧栏时菜单在右）；会话页再显示标题与开启新对话 */
export const MobileHeader = ({ title, side = 'left' }: { title?: string; side?: SiderSide }) => {
  const t = useTranslate()
  return (
    <div className={clsx(styles.header, side === 'right' && styles.right)}>
      <IconButton
        size="xl"
        tone="primary"
        icon={<IconMenuOutline20 />}
        aria-label={t('expandSiderbarButton')}
        onClick={openMobileSider}
      />
      {title === undefined ? null : (
        <>
          <div className={styles.title}>{title}</div>
          <IconButton
            size="xl"
            tone="primary"
            icon={<IconNewChatOutline20 />}
            aria-label={t('newChat')}
            onClick={newChat}
          />
        </>
      )}
    </div>
  )
}
