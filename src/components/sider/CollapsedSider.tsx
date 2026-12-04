import clsx from 'clsx'
import { IconPanelLeftOutline16, NewChatIcon } from '../base/icons.js'
import { useTranslate } from '../../i18n/index.js'
import { setSiderCollapsed } from '../../services/settings.js'
import { newChat } from '../../services/chat/store.js'
import { IconButton } from '../base/IconButton.js'
import type { SiderSide } from './side.js'
import styles from './Sider.module.css'

/** 收起后左上角（右侧侧栏时为右上角）的按钮组 */
export const CollapsedSider = ({ side = 'left' }: { side?: SiderSide }) => {
  const t = useTranslate()
  return (
    <div className={clsx(styles.collapsed, side === 'right' && styles.collapsedRight)}>
      <div className={styles.collapsedGroup}>
        <IconButton
          size="m"
          tone="primary"
          icon={<IconPanelLeftOutline16 />}
          tooltip={t('expandSiderbarButton')}
          onClick={() => setSiderCollapsed(false)}
        />
        <IconButton
          size="m"
          tone="primary"
          icon={<NewChatIcon />}
          tooltip={t('newChat')}
          onClick={newChat}
        />
      </div>
    </div>
  )
}
