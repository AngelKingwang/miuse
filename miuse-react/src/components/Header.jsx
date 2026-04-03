import './Header.css'

function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <span className="search iconfont">&#xe651;</span>
        <ul>
          <li>我的</li>
          <li className="active">乐库</li>
          <li>直播</li>
          <li>唱歌</li>
        </ul>
        <span className="app iconfont">&#xe83c;</span>
      </nav>
    </header>
  )
}

export default Header
