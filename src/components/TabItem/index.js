import './index.css'

const TabItem = props => {
  const {tabsDetails, updateActiveTabId, isActive} = props
  const {tabId, displayText} = tabsDetails

  const onClickTabItem = () => {
    updateActiveTabId(tabId)
  }

  const activeTabClassName = isActive ? 'active-tab-item' : ''

  return (
    <li className={`tab-item ${activeTabClassName}`}>
      <button type="button" className="tab-button" onClick={onClickTabItem}>
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
