import './HomePage.css'

function HomePage() {
  const tabs = [
    { icon: '&#xe622;', name: '每日红包' },
    { icon: '&#xe601;', name: '排行' },
    { icon: '&#xe626;', name: '电台' },
    { icon: '&#xe6c1;', name: '歌手' },
    { icon: '&#xe604;', name: '视频' },
    { icon: '&#xe660;', name: '分类' },
    { icon: '&#xe613;', name: '酷我耳机' },
    { icon: '&#xe606;', name: '音乐包' },
    { icon: '&#xe678;', name: 'HiFi音乐' },
    { icon: '&#xe83c;', name: 'DJ' },
  ]

  const recommendations = [
    { img: '/img/song_02.jpg', title: '每日为你精选好歌' },
    { img: '/img/song_08.jpg', title: "'Channel少女时代'的背景音乐" },
    { img: '/img/song_06.jpg', title: 'Okasian' },
    { img: '/img/song_03.jpg', title: '每日为你精选好歌' },
    { img: '/img/song_05.jpg', title: "'Channel少女时代'的背景音乐" },
    { img: '/img/song_04.jpg', title: 'Okasian' },
  ]

  const radios = [
    { img: '/img/song_06.jpg', title: '每日为你精选好歌' },
    { img: '/img/song_08.jpg', title: "'Channel少女时代'的背景音乐" },
    { img: '/img/song_03.jpg', title: 'Okasian' },
    { img: '/img/song_05.jpg', title: '每日为你精选好歌' },
    { img: '/img/song_02.jpg', title: "'Channel少女时代'的背景音乐" },
    { img: '/img/song_04.jpg', title: 'Okasian' },
  ]

  return (
    <main className="home-page">
      <section className="banner"></section>
      
      <section className="tab">
        <ul>
          {tabs.map((tab, index) => (
            <li key={index}>
              <a 
                className="iconfont" 
                href="javascript:;"
                dangerouslySetInnerHTML={{ __html: tab.icon }}
              />
              <span>{tab.name}</span>
            </li>
          ))}
        </ul>
      </section>
      
      <section className="song-com">
        <p className="section-title">
          <span>个性化推荐</span>
          <i className="iconfont">更多&#xe625;</i>
        </p>
        <section className="choose">
          {recommendations.map((item, index) => (
            <figure key={index}>
              <img src={item.img} alt={item.title} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </section>
      </section>
      
      <section className="song-com">
        <p className="section-title">
          <span>热门电台</span>
          <i className="iconfont">更多&#xe625;</i>
        </p>
        <section className="choose">
          {radios.map((item, index) => (
            <figure key={index}>
              <img className="crile" src={item.img} alt={item.title} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </section>
      </section>
    </main>
  )
}

export default HomePage
