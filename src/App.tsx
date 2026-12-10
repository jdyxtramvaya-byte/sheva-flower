import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Flower2, Heart, Instagram, Minus, Plus, ShoppingBag, Sparkles, X, House, MessageCircle, Truck } from 'lucide-react'

type Product = { id: number; name: string; note: string; category: string; image: string; tag?: string }
const products: Product[] = [
  { id: 1, name: 'Тихая роскошь', note: 'Нежная палитра · авторская сборка', category: 'Авторские', tag: 'Бестселлер', image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'Розовый шёлк', note: 'Пудровые оттенки · воздушный объём', category: 'Розы', image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'В самое сердце', note: 'Выразительный букет · яркий акцент', category: 'Авторские', tag: 'Выбор флориста', image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'Белая история', note: 'Молочная гамма · деликатная фактура', category: 'Композиции', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'Цветочное настроение', note: 'Сезонные цветы · свободная форма', category: 'Авторские', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Нежность в деталях', note: 'Лёгкая композиция · пастельные тона', category: 'Композиции', image: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=900&q=85' },
]
const filters = ['Все', 'Авторские', 'Розы', 'Композиции']

export default function App() {
  const [filter, setFilter] = useState('Все')
  const [cart, setCart] = useState<number[]>([])
  const [cartOpen, setCartOpen] = useState(() => window.location.hash === '#/cart')
  const [activeTab, setActiveTab] = useState(() => {
    const route = window.location.hash.replace('#/', '')
    return ['home', 'catalog', 'builder', 'delivery', 'contacts', 'cart', 'product'].includes(route) ? route : 'home'
  })
  const [builderOpen, setBuilderOpen] = useState(() => window.location.hash === '#/builder')
  const [selected, setSelected] = useState<Product | null>(null)
  const [sent, setSent] = useState(false)
  useEffect(() => {
    const syncRoute = () => {
      const route = window.location.hash.replace('#/', '')
      setActiveTab(['home', 'catalog', 'builder', 'delivery', 'contacts', 'cart', 'product'].includes(route) ? route : 'home')
    }
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => { window.removeEventListener('hashchange', syncRoute); window.removeEventListener('popstate', syncRoute) }
  }, [])
  const navigate = (page: string) => {
    setActiveTab(page)
    window.history.pushState(null, '', '#/' + page)
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (page === 'builder') setBuilderOpen(true)
    else setBuilderOpen(false)
    if (page === 'cart') setCartOpen(true)
  }
  const [builderFlower,setBuilderFlower]=useState('Розы')
  const [builderCount,setBuilderCount]=useState(11)
  const [builderWrap,setBuilderWrap]=useState('Матовая бумага')
  const [builderGreen,setBuilderGreen]=useState(true)
  const [builderCard,setBuilderCard]=useState(false)
  const [builderName,setBuilderName]=useState('')
  const [builderPhone,setBuilderPhone]=useState('')
  const [builderDate,setBuilderDate]=useState('')
  const [builderAddress,setBuilderAddress]=useState('')
  const [builderWish,setBuilderWish]=useState('')
  const builderMessage=encodeURIComponent('Здравствуйте! Хочу собрать букет в SHEVA FLOWER.\nЦветы: '+builderFlower+'\nКоличество: '+builderCount+'\nУпаковка: '+builderWrap+'\nЗелень: '+(builderGreen?'Да':'Нет')+'\nОткрытка: '+(builderCard?'Да':'Нет')+'\nИмя: '+builderName+'\nТелефон: '+builderPhone+'\nДата: '+(builderDate||'обсудим')+'\nДоставка: '+(builderAddress||'обсудим')+'\nПожелания: '+(builderWish||'нет')+'\nПодскажите стоимость и наличие, пожалуйста.')

  const visible = useMemo(() => filter === 'Все' ? products : products.filter(p => p.category === filter), [filter])
  const add = (id: number) => { setCart(v => [...v, id]); setSelected(null); navigate('cart') }
  const remove = (id: number) => setCart(v => { const i = v.indexOf(id); return i < 0 ? v : [...v.slice(0, i), ...v.slice(i + 1)] })
  const cartItems = products.filter(p => cart.includes(p.id)).map(p => ({ ...p, count: cart.filter(id => id === p.id).length }))
  const orderText = encodeURIComponent('Здравствуйте! Хочу оформить заказ в SHEVA FLOWER.\n' + cartItems.map(p => p.name + ' — ' + p.count + ' шт.').join('\n') + '\nПодскажите, пожалуйста, стоимость и варианты доставки.')
  const telegram = 'https://t.me/sheva_flower007'
  const instagram = 'https://www.instagram.com/sheva_flower_shop_82/'
  const taplink = 'https://taplink.cc/shevaflowershop'
  const whatsapp = 'https://wa.me/79880999909'
  const priceChannel = 'https://t.me/sheva_flowers'
  const map = 'https://yandex.com/maps/org/sheva_flower_shop/37297454079/'

  return <div className="site" data-page={activeTab}>
    <div className="topline">СИМФЕРОПОЛЬ · ДОСТАВКА ПО КРЫМУ <span>Цветы, которые говорят за вас</span></div>
    <header className="header">
      <a className="brand" href="#/home" onClick={() => navigate('home')}><span className="brand-mark"><Flower2 size={21}/></span><span>SHEVA<small>FLOWER</small></span></a>
      <span className="header-note">FLOWER BOUTIQUE <i>·</i> СИМФЕРОПОЛЬ</span>
      <a className="header-phone" href="tel:+79880999909">+7 (988) 099-99-09</a>
    </header>
    <div className="ticker" aria-label="Авторские букеты и доставка по Крыму"><div className="ticker-track"><span>ЦВЕТЫ С ХАРАКТЕРОМ</span><i>✳</i><span>АВТОРСКАЯ ФЛОРИСТИКА</span><i>✳</i><span>СИМФЕРОПОЛЬ · КРЫМ</span><i>✳</i><span>ПОВОД НЕ НУЖЕН</span><i>✳</i><span>ЦВЕТЫ С ХАРАКТЕРОМ</span><i>✳</i><span>АВТОРСКАЯ ФЛОРИСТИКА</span><i>✳</i></div></div>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy"><div className="eyebrow"><span/> FLOWER BOUTIQUE · CRIMEA</div><h1>Красота,<br/>которую <i>чувствуют.</i></h1><p>Необычные букеты, выразительные сочетания и внимание к каждой детали. Чтобы впечатлить, порадовать или просто сказать: «я о тебе подумал».</p><div className="hero-actions"><a className="button dark" href="#/catalog" onClick={() => navigate('catalog')}>Выбрать букет <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Познакомиться <ArrowDown size={15}/></a></div><div className="hero-note"><span className="note-line"/>СОЗДАНО С ЛЮБОВЬЮ К ДЕТАЛЯМ</div></div>
        <div className="hero-visual"><div className="hero-image"><img src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1400&q=90" alt="Нежный авторский букет цветов"/></div><div className="hero-stamp"><span>FLOWERS</span><Flower2 size={25}/><span>WITH LOVE</span></div><div className="image-caption">01 / THE ART OF FLOWERS</div></div>
        <div className="hero-index">S · F <span>EST. WITH LOVE</span></div>
      </section>


      <section className="builder-section" id="builder">
        <div className="builder-teaser">
          <div className="builder-teaser-copy">
            <span className="section-kicker">SHEVA FLOWER · ATELIER</span>
            <h2>Букет, который<br/><i>начинается с вас.</i></h2>
            <p>Выберите цветы, оттенок и детали — мы соберём композицию под ваше настроение.</p>
            <button className="builder-launch" type="button" onClick={() => navigate('builder')}>Создать свой букет <ArrowUpRight size={17}/></button>
          </div>
          <div className="builder-teaser-image"><img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85" alt="Авторский букет для вдохновения"/><span>YOUR FLOWER STORY</span></div>
          <div className="builder-teaser-index">01 <i>—</i> PERSONAL ATELIER</div>
        </div>
      </section>
      {builderOpen && <div className="overlay builder-overlay" onClick={() => navigate('home')}>
        <section className="builder-panel" role="dialog" aria-modal="true" aria-label="Конструктор букета" onClick={e => e.stopPropagation()}>
          <div className="builder-panel-head"><div><span className="section-kicker">SHEVA FLOWER · ATELIER</span><h2>Создайте <i>свой букет</i></h2></div><button className="icon-btn" onClick={() => navigate('home')} aria-label="Закрыть конструктор"><X/></button></div>
                  <div className="builder-heading"><div><div className="section-kicker">СОЗДАЙТЕ СВОЮ КОМПОЗИЦИЮ</div><h2>Соберите букет<br/><i>своими руками.</i></h2></div><p>Выберите цветы, настроение и детали. Флорист уточнит наличие и рассчитает итоговую стоимость.</p></div>
        <div className="builder-layout"><div className="builder-controls">
          <div className="builder-step"><span>01</span><div><h3>Какие цветы?</h3><div className="builder-options">{['Розы','Тюльпаны','Пионы','Сезонный микс'].map((v,i)=><button type="button" key={v} className={builderFlower===v?'builder-choice selected':'builder-choice'} onClick={()=>setBuilderFlower(v)}><i className={'flower-dot dot-'+i}/>{v}</button>)}</div></div></div>
          <div className="builder-step"><span>02</span><div><h3>Количество стеблей</h3><div className="stem-counter"><button type="button" onClick={()=>setBuilderCount(v=>Math.max(3,v-1))}><Minus size={16}/></button><strong>{builderCount}</strong><button type="button" onClick={()=>setBuilderCount(v=>Math.min(51,v+1))}><Plus size={16}/></button><small>от 3 до 51</small></div></div></div>
          <div className="builder-step"><span>03</span><div><h3>Упаковка</h3><div className="builder-options">{['Матовая бумага','Крафт','Тканевая лента','Без упаковки'].map((v,i)=><button type="button" key={v} className={builderWrap===v?'builder-choice selected':'builder-choice'} onClick={()=>setBuilderWrap(v)}><i className={'wrap-swatch swatch-'+i}/>{v}</button>)}</div></div></div>
          <div className="builder-extras"><label><input type="checkbox" checked={builderGreen} onChange={e=>setBuilderGreen(e.target.checked)}/> Зелень</label><label><input type="checkbox" checked={builderCard} onChange={e=>setBuilderCard(e.target.checked)}/> Открытка</label></div>
        </div>
        <div className="bouquet-preview"><div className="preview-top"><span>ВАША КОМПОЗИЦИЯ</span><span>LIVE PREVIEW</span></div><div className="bouquet-photo"><img src={({'Розы':'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=1100&q=90','Тюльпаны':'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1100&q=90','Пионы':'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1100&q=90','Сезонный микс':'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1100&q=90'})[builderFlower]} alt={'Пример букета: '+builderFlower}/><div className="bouquet-photo-shade"/><div className="bouquet-photo-caption"><span>ВАШ ВЫБОР</span><strong>{builderFlower}</strong><small>{builderCount} стеблей · {builderWrap.toLowerCase()}</small></div><span className="bouquet-photo-note">ВИЗУАЛЬНЫЙ ПРИМЕР</span></div><div className="preview-details"><div><strong>{builderFlower}</strong><span>{builderCount} стеблей · {builderWrap.toLowerCase()}</span></div><span>{builderCard?'С открыткой':'Без открытки'}</span></div><div className="preview-price"><span>СТОИМОСТЬ</span><strong>Уточним у флориста</strong></div></div></div>
        <div className="builder-order"><div className="builder-order-title"><span>ФИНАЛЬНЫЙ ШАГ</span><h3>Куда доставить<br/><i>ваши эмоции?</i></h3><p>Заявка откроется в Telegram уже с выбранным составом.</p></div><div className="builder-form"><input placeholder="Ваше имя" value={builderName} onChange={e=>setBuilderName(e.target.value)}/><input placeholder="Номер телефона" value={builderPhone} onChange={e=>setBuilderPhone(e.target.value)}/><input aria-label="Дата доставки" type="date" value={builderDate} onChange={e=>setBuilderDate(e.target.value)}/><input placeholder="Город и адрес доставки" value={builderAddress} onChange={e=>setBuilderAddress(e.target.value)}/><textarea placeholder="Пожелания к букету (необязательно)" value={builderWish} onChange={e=>setBuilderWish(e.target.value)}/><a className="button dark full" href={'https://t.me/sheva_flower007?text='+builderMessage} target="_blank" rel="noreferrer">Отправить заявку флористу <ArrowUpRight size={17}/></a><small>Предварительная заявка, не оплата. Цену и доставку подтвердит менеджер.</small></div></div>
        </section>
      </div>}

      <section className="intro" id="about"><div className="section-kicker">01 — НАШ ПОДХОД</div><div className="intro-content"><h2>Не просто цветы.<br/><i>Впечатление.</i></h2><div><p>У каждого повода свой оттенок, у каждого чувства — своя форма. Мы собираем композиции, в которых важна каждая деталь: от первого взгляда до момента вручения.</p><a className="under-link" href={telegram} target="_blank" rel="noreferrer">Расскажите, что задумали <ArrowUpRight size={16}/></a></div></div></section>

      <section className="catalog section-pad" id="catalog"><div className="catalog-head"><div><div className="section-kicker">02 — ИЗБРАННОЕ</div><h2>Букеты с <i>характером</i></h2></div><p>Каждый букет — отдельная история.<br/>Найдите ту, что хочется рассказать.</p></div>
        <div className="filters">{filters.map(f => <button key={f} className={filter === f ? 'filter active' : 'filter'} onClick={() => setFilter(f)}>{f}</button>)}</div>
        <div className="product-grid">{visible.map((p, i) => <article className="product" key={p.id}><button className="product-image" onClick={() => {setSelected(p);navigate('product')}}><img src={p.image} alt={p.name}/><span className="product-image-index">0{i + 1}</span>{p.tag && <span className="product-tag">{p.tag}</span>}<span className="quick-view">Открыть букет <ArrowUpRight size={15}/></span></button><div className="product-meta"><div className="product-copy"><h3>{p.name}</h3><p>{p.note}</p><div className="product-price">Стоимость <strong>Уточняется</strong></div></div><button className="add-btn" aria-label={'Добавить '+p.name} onClick={() => add(p.id)}><ArrowUpRight size={18}/></button></div><div className="product-number">SHEVA FLOWER <span>·</span> авторская флористика</div></article>)}</div>
        <div className="catalog-foot"><span>НЕ НАШЛИ ТО, ЧТО ИСКАЛИ?</span><a href={telegram} target="_blank" rel="noreferrer">Создадим букет по вашему настроению <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="quote-band"><div className="quote-image"><img src="https://images.unsplash.com/photo-1494625927555-6ec4433b1571?auto=format&fit=crop&w=1100&q=85" alt="Цветы в мягком естественном свете"/></div><div className="quote-copy"><div className="section-kicker">03 — ЭМОЦИЯ В КАЖДОМ ЦВЕТКЕ</div><h2>«Иногда один<br/>букет говорит<br/><i>больше слов.»</i></h2><p>День рождения, признание, благодарность или просто желание порадовать. Повод не обязателен.</p><a className="button light" href={telegram} target="_blank" rel="noreferrer">Обсудить мой букет <ArrowUpRight size={17}/></a></div></section>

      <section className="delivery section-pad" id="delivery"><div className="section-kicker">04 — ПРОСТО И УДОБНО</div><div className="delivery-grid"><div><h2>От нашей мастерской<br/><i>до вашей истории.</i></h2><p>Наша мастерская находится в Симферополе. Принимаем заказы с доставкой по Крыму. Стоимость и сроки доставки в ваш город уточним при оформлении.</p><div className="delivery-address"><span>АДРЕС МАСТЕРСКОЙ</span><a href={map} target="_blank" rel="noreferrer">Симферополь, ул. Бор Чокрак, 5 <ArrowUpRight size={14}/></a></div><a className="under-link" href={telegram} target="_blank" rel="noreferrer">Уточнить доставку <ArrowUpRight size={16}/></a></div><div className="steps"><div className="step"><b>01</b><div><h3>Выбираете настроение</h3><p>Из каталога или рассказываете свою идею.</p></div></div><div className="step"><b>02</b><div><h3>Согласуем детали</h3><p>Обсуждаем состав, бюджет и удобное время.</p></div></div><div className="step"><b>03</b><div><h3>Дарите эмоции</h3><p>Подготавливаем букет и организуем доставку.</p></div></div></div></div></section>

      <section className="contact" id="contacts"><div className="contact-flower"><Flower2 size={42} strokeWidth={1}/></div><div className="section-kicker">05 — БУДЕМ НА СВЯЗИ</div><h2>У цветов есть<br/><i>свой язык.</i></h2><p>Поможем подобрать тот самый букет.</p><a className="button light" href={telegram} target="_blank" rel="noreferrer">Написать нам <ArrowUpRight size={17}/></a><div className="contact-details"><a href="tel:+79880999909">+7 (988) 099-99-09</a><span>Симферополь · ул. Бор Чокрак, 5</span></div><div className="contact-social"><a href={instagram} target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram</a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15}/></a><a href={taplink} target="_blank" rel="noreferrer">Все контакты <ArrowUpRight size={15}/></a><a href={priceChannel} target="_blank" rel="noreferrer">Каталог и цены в Telegram <ArrowUpRight size={15}/></a><a href={map} target="_blank" rel="noreferrer">Яндекс Карты <ArrowUpRight size={15}/></a></div></section>
    </main>

    <footer className="footer"><a className="brand footer-brand" href="#/home" onClick={() => navigate('home')}><span className="brand-mark"><Flower2 size={20}/></span><span>SHEVA<small>FLOWER</small></span></a><span>СИМФЕРОПОЛЬ · КРЫМ</span><span>© SHEVA FLOWER 2026</span><a href="#/home" onClick={() => navigate('home')}>НАВЕРХ ↑</a></footer>
    <nav className="glass-dock" aria-label="Основная навигация">
      <a className={activeTab === 'home' ? 'dock-item active' : 'dock-item'} href="#/home" onClick={() => navigate('home')}><House size={19}/><span>Главная</span></a>
      <a className={activeTab === 'catalog' ? 'dock-item active' : 'dock-item'} href="#/catalog" onClick={() => navigate('catalog')}><Flower2 size={19}/><span>Каталог</span></a>
      <button className="dock-item dock-build" type="button" onClick={() => navigate('builder')} aria-label="Открыть сборку букета"><span className="dock-build-icon"><Sparkles size={22}/></span><span>Сборка</span></button>
      <a className={activeTab === 'delivery' ? 'dock-item active' : 'dock-item'} href="#/delivery" onClick={() => navigate('delivery')}><Truck size={19}/><span>Доставка</span></a>
      <a className={activeTab === 'contacts' ? 'dock-item active' : 'dock-item'} href="#/contacts" onClick={() => navigate('contacts')}><MessageCircle size={19}/><span>Связь</span></a>
      <button className={activeTab === 'cart' ? 'dock-item dock-cart active' : 'dock-item dock-cart'} onClick={() => navigate('cart')} aria-label={`Корзина, товаров: ${cart.length}`}><span className="dock-cart-icon"><ShoppingBag size={19}/><b>{cart.length}</b></span><span>Корзина</span></button>
    </nav>

    {cartOpen && <div className="overlay" onClick={() => {setCartOpen(false);navigate('catalog')}}><aside className="drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><div><span className="section-kicker">ВАШ ВЫБОР</span><h2>Корзина <i>({cart.length})</i></h2></div><button className="icon-btn" onClick={() => setCartOpen(false)}><X/></button></div>{cartItems.length ? <><div className="cart-list">{cartItems.map(p => <div className="cart-row" key={p.id}><img src={p.image} alt=""/><div className="cart-info"><h3>{p.name}</h3><span>{p.note}</span><div className="quantity"><button onClick={() => remove(p.id)}><Minus size={13}/></button><b>{p.count}</b><button onClick={() => add(p.id)}><Plus size={13}/></button></div></div><button className="remove" onClick={() => setCart(v => v.filter(id => id !== p.id))}><X size={15}/></button></div>)}</div><div className="drawer-bottom"><p>Стоимость и наличие подтвердим в сообщении — ассортимент и цены уточняются.</p><a className="button dark full" href={telegram+'?text='+orderText} target="_blank" rel="noreferrer" onClick={() => setSent(true)}>Продолжить в Telegram <ArrowUpRight size={17}/></a><span className="secure-note"><Check size={13}/> Заказ подтверждается менеджером</span></div></> : <div className="empty-cart"><ShoppingBag size={32} strokeWidth={1}/><h3>Пока здесь пусто</h3><p>Добавьте букет, который вам понравился.</p><button className="button dark" onClick={() => setCartOpen(false)}>Перейти в каталог <ArrowRight size={16}/></button></div>}</aside></div>}
    {selected && <div className="overlay modal-overlay" onClick={() => {setSelected(null);navigate('catalog')}}><div className="product-modal" onClick={e => e.stopPropagation()}><button className="modal-close icon-btn" onClick={() => setSelected(null)}><X/></button><img src={selected.image} alt={selected.name}/><div className="modal-copy"><span className="section-kicker">SHEVA FLOWER · SELECTION</span><h2>{selected.name}</h2><p>{selected.note}. Напишите нам, чтобы уточнить состав, размер и стоимость букета.</p><button className="button dark full" onClick={() => add(selected.id)}>Добавить в корзину <Plus size={17}/></button></div></div></div>}
  </div>
}