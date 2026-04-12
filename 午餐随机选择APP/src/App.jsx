import { useState, useEffect, useCallback } from 'react'

// ─── 内置菜单 ───
const DEFAULT_MENU = [
  { name: '鸡胸肉', emoji: '🍗', protein: 31, carbs: 0, calories: 165, tags: ['高蛋白', '低脂'], category: '肉类' },
  { name: '牛腱肉', emoji: '🥩', protein: 28, carbs: 0, calories: 150, tags: ['高蛋白'], category: '肉类' },
  { name: '猪里脊', emoji: '🥓', protein: 26, carbs: 0, calories: 143, tags: ['高蛋白'], category: '肉类' },
  { name: '羊肉片', emoji: '🍖', protein: 25, carbs: 0, calories: 250, tags: ['高蛋白'], category: '肉类' },
  { name: '三文鱼', emoji: '🍣', protein: 25, carbs: 0, calories: 208, tags: ['高蛋白', 'Omega-3'], category: '海鲜' },
  { name: '虾仁', emoji: '🦐', protein: 24, carbs: 0, calories: 99, tags: ['高蛋白', '低脂', '低卡'], category: '海鲜' },
  { name: '鲈鱼', emoji: '🐟', protein: 23, carbs: 0, calories: 124, tags: ['高蛋白', '低脂'], category: '海鲜' },
  { name: '带鱼', emoji: '🐠', protein: 18, carbs: 0, calories: 127, tags: ['高蛋白'], category: '海鲜' },
  { name: '水煮蛋', emoji: '🥚', protein: 13, carbs: 1, calories: 155, tags: ['高蛋白', '低碳水'], category: '蛋类' },
  { name: '蒸蛋羹', emoji: '🍮', protein: 10, carbs: 2, calories: 80, tags: ['低卡'], category: '蛋类' },
  { name: '番茄炒蛋', emoji: '🍳', protein: 12, carbs: 8, calories: 150, tags: [], category: '蛋类' },
  { name: '西兰花', emoji: '🥦', protein: 4, carbs: 7, calories: 55, tags: ['低卡', '高纤维'], category: '蔬菜' },
  { name: '菠菜', emoji: '🥬', protein: 3, carbs: 4, calories: 23, tags: ['低卡', '高纤维'], category: '蔬菜' },
  { name: '芦笋', emoji: '🌿', protein: 3, carbs: 4, calories: 27, tags: ['低卡', '高纤维'], category: '蔬菜' },
  { name: '蒜蓉生菜', emoji: '🥗', protein: 2, carbs: 3, calories: 20, tags: ['低卡'], category: '蔬菜' },
  { name: '紫菜蛋花汤', emoji: '🍜', protein: 5, carbs: 3, calories: 35, tags: ['低卡'], category: '汤类' },
  { name: '番茄牛肉汤', emoji: '🥣', protein: 12, carbs: 6, calories: 90, tags: ['高蛋白'], category: '汤类' },
  { name: '冬瓜排骨汤', emoji: '🫕', protein: 8, carbs: 5, calories: 70, tags: [], category: '汤类' },
  { name: '豆腐', emoji: '🧈', protein: 8, carbs: 2, calories: 76, tags: ['低卡', '高蛋白'], category: '豆制品' },
  { name: '毛豆', emoji: '🫛', protein: 11, carbs: 9, calories: 122, tags: ['高蛋白', '高纤维'], category: '豆制品' },
  { name: '腐竹', emoji: '🥜', protein: 22, carbs: 12, calories: 230, tags: ['高蛋白'], category: '豆制品' },
  { name: '豆皮卷', emoji: '🌯', protein: 18, carbs: 8, calories: 180, tags: ['高蛋白'], category: '豆制品' },
]

const ENCOURAGEMENTS = [
  '高蛋白选手就是你！💪',
  '今天也要元气满满！✨',
  '营养均衡，干饭不犹豫！🔥',
  '蛋白质拉满，碳水适量！👏',
  '吃饱了才有力气减肥！😄',
  '这一餐，稳了！🎯',
  '科学饮食，越吃越瘦！📐',
  '你的身体会感谢你的选择！❤️',
  '增肌减脂，就靠这一顿！🏋️',
  '拒绝选择困难，开吃！🚀',
]

const CATEGORIES = ['肉类', '海鲜', '蛋类', '蔬菜', '汤类', '豆制品']

// ─── 营养评级 ───
function getRating(protein, carbs) {
  const ratio = protein / (carbs + 1)
  if (ratio >= 3) return { grade: 'S', color: '#ff6b6b', bg: 'rgba(255,107,107,0.15)' }
  if (ratio >= 2) return { grade: 'A', color: '#ffd93d', bg: 'rgba(255,217,61,0.15)' }
  if (ratio >= 1) return { grade: 'B', color: '#6bcb77', bg: 'rgba(107,203,119,0.15)' }
  return { grade: 'C', color: '#4d96ff', bg: 'rgba(77,150,255,0.15)' }
}

// ─── 智能推荐算法 ───
function smartRecommend(menu) {
  // 计算每道菜的营养评分用于加权随机
  const scored = menu.map(item => ({
    ...item,
    score: item.protein / (item.carbs + 1),
  }))

  const selected = []
  const usedCategories = new Set()
  let pool = [...scored]

  for (let i = 0; i < 3 && pool.length > 0; i++) {
    // 过滤掉已使用的分类
    let candidates = pool.filter(d => !usedCategories.has(d.category))
    if (candidates.length === 0) candidates = pool

    // 加权随机选择
    const totalWeight = candidates.reduce((sum, d) => sum + d.score + 0.5, 0)
    let rand = Math.random() * totalWeight
    let pick = candidates[0]
    for (const c of candidates) {
      rand -= (c.score + 0.5)
      if (rand <= 0) { pick = c; break }
    }

    selected.push(pick)
    usedCategories.add(pick.category)
    pool = pool.filter(d => d.name !== pick.name)
  }

  return selected
}

// ─── 获取今天的 key ───
function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

// ─── 样式 ───
const styles = {
  header: {
    textAlign: 'center',
    padding: '20px 0 10px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 700,
    background: 'linear-gradient(90deg, #c084fc, #fb7185, #fbbf24)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '4px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#888',
  },
  btnWrap: {
    display: 'flex',
    justifyContent: 'center',
    padding: '30px 0',
  },
  mainBtn: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    border: 'none',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    fontSize: '20px',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 8px 32px rgba(102,126,234,0.4)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    userSelect: 'none',
  },
  mainBtnEmoji: {
    fontSize: '36px',
    lineHeight: 1,
  },
  encouragement: {
    textAlign: 'center',
    fontSize: '16px',
    color: '#fbbf24',
    fontWeight: 600,
    margin: '0 0 16px',
    minHeight: '24px',
  },
  card: {
    background: 'rgba(255,255,255,0.06)',
    backdropFilter: 'blur(12px)',
    borderRadius: '16px',
    padding: '16px',
    marginBottom: '12px',
    border: '1px solid rgba(255,255,255,0.08)',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  cardEmoji: {
    fontSize: '40px',
    flexShrink: 0,
  },
  cardBody: {
    flex: 1,
    textAlign: 'left',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '6px',
  },
  cardName: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#f3f4f6',
  },
  ratingBadge: {
    fontSize: '12px',
    fontWeight: 800,
    padding: '2px 8px',
    borderRadius: '6px',
    lineHeight: '18px',
  },
  categoryBadge: {
    fontSize: '11px',
    padding: '2px 6px',
    borderRadius: '4px',
    background: 'rgba(255,255,255,0.08)',
    color: '#aaa',
  },
  cardNutrients: {
    display: 'flex',
    gap: '12px',
    fontSize: '13px',
    color: '#9ca3af',
  },
  tagRow: {
    display: 'flex',
    gap: '6px',
    marginTop: '6px',
    flexWrap: 'wrap',
  },
  tag: {
    fontSize: '11px',
    padding: '1px 6px',
    borderRadius: '4px',
    background: 'rgba(192,132,252,0.15)',
    color: '#c084fc',
  },
  summary: {
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '12px',
    padding: '14px',
    display: 'flex',
    justifyContent: 'space-around',
    margin: '16px 0',
    border: '1px solid rgba(255,255,255,0.06)',
  },
  summaryItem: {
    textAlign: 'center',
  },
  summaryValue: {
    fontSize: '22px',
    fontWeight: 700,
    color: '#f3f4f6',
  },
  summaryLabel: {
    fontSize: '12px',
    color: '#888',
    marginTop: '2px',
  },
  section: {
    marginTop: '28px',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: 700,
    color: '#d1d5db',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  historyItem: {
    background: 'rgba(255,255,255,0.04)',
    borderRadius: '10px',
    padding: '10px 14px',
    marginBottom: '8px',
    fontSize: '13px',
    color: '#9ca3af',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyDishes: {
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap',
  },
  historyTime: {
    fontSize: '11px',
    color: '#666',
    flexShrink: 0,
    marginLeft: '8px',
  },
  formRow: {
    display: 'flex',
    gap: '8px',
    marginBottom: '8px',
    flexWrap: 'wrap',
  },
  input: {
    flex: 1,
    minWidth: '60px',
    padding: '8px 10px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.06)',
    color: '#e0e0e0',
    fontSize: '13px',
    outline: 'none',
  },
  addBtn: {
    padding: '8px 16px',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  menuItem: {
    background: 'rgba(255,255,255,0.04)',
    borderRadius: '10px',
    padding: '8px 12px',
    marginBottom: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '14px',
  },
  deleteBtn: {
    background: 'rgba(255,80,80,0.15)',
    border: 'none',
    color: '#ff6b6b',
    borderRadius: '6px',
    padding: '4px 10px',
    fontSize: '12px',
    cursor: 'pointer',
  },
  toggleBtn: {
    background: 'none',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#9ca3af',
    borderRadius: '8px',
    padding: '6px 14px',
    fontSize: '13px',
    cursor: 'pointer',
    marginTop: '4px',
  },
}

function App() {
  const [menu, setMenu] = useState(() => {
    const saved = localStorage.getItem('lunch-menu')
    return saved ? JSON.parse(saved) : DEFAULT_MENU
  })
  const [result, setResult] = useState(null)
  const [spinning, setSpinning] = useState(false)
  const [showAnim, setShowAnim] = useState(false)
  const [encouragement, setEncouragement] = useState('')
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('lunch-history')
    if (!saved) return []
    const parsed = JSON.parse(saved)
    // 只保留今天的记录
    return parsed.filter(h => h.date === todayKey())
  })
  const [showForm, setShowForm] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [form, setForm] = useState({ name: '', emoji: '🍽️', protein: '', carbs: '', calories: '', category: '肉类' })

  // 持久化
  useEffect(() => { localStorage.setItem('lunch-menu', JSON.stringify(menu)) }, [menu])
  useEffect(() => { localStorage.setItem('lunch-history', JSON.stringify(history)) }, [history])

  const handleSpin = useCallback(() => {
    if (spinning || menu.length < 3) return
    setSpinning(true)
    setShowAnim(false)
    setResult(null)

    setTimeout(() => {
      const picks = smartRecommend(menu)
      setResult(picks)
      setEncouragement(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)])
      setSpinning(false)

      // 触发入场动画
      requestAnimationFrame(() => setShowAnim(true))

      // 保存历史
      const record = {
        date: todayKey(),
        time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
        dishes: picks.map(p => `${p.emoji}${p.name}`),
      }
      setHistory(prev => [record, ...prev].slice(0, 5))
    }, 800)
  }, [spinning, menu])

  const handleAdd = () => {
    if (!form.name || !form.protein || !form.carbs || !form.calories) return
    const newDish = {
      name: form.name,
      emoji: form.emoji || '🍽️',
      protein: Number(form.protein),
      carbs: Number(form.carbs),
      calories: Number(form.calories),
      tags: [],
      category: form.category,
    }
    setMenu(prev => [...prev, newDish])
    setForm({ name: '', emoji: '🍽️', protein: '', carbs: '', calories: '', category: '肉类' })
  }

  const handleDelete = (name) => {
    setMenu(prev => prev.filter(d => d.name !== name))
  }

  const totalProtein = result ? result.reduce((s, d) => s + d.protein, 0) : 0
  const totalCarbs = result ? result.reduce((s, d) => s + d.carbs, 0) : 0
  const totalCalories = result ? result.reduce((s, d) => s + d.calories, 0) : 0

  return (
    <div>
      {/* 标题 */}
      <div style={styles.header}>
        <div style={styles.title}>今天吃什么？</div>
        <div style={styles.subtitle}>智能推荐 · 高蛋白 · 低碳水</div>
      </div>

      {/* 大圆按钮 */}
      <div style={styles.btnWrap}>
        <button
          style={{
            ...styles.mainBtn,
            animation: spinning ? 'spin 0.8s ease-in-out' : 'none',
            transform: spinning ? undefined : 'scale(1)',
          }}
          onClick={handleSpin}
          onMouseEnter={e => { if (!spinning) e.currentTarget.style.transform = 'scale(1.08)' }}
          onMouseLeave={e => { if (!spinning) e.currentTarget.style.transform = 'scale(1)' }}
        >
          <span style={styles.mainBtnEmoji}>🎰</span>
          <span>{spinning ? '选择中...' : '开吃！'}</span>
        </button>
      </div>

      {/* 鼓励语 */}
      {result && <div style={styles.encouragement}>{encouragement}</div>}

      {/* 推荐结果 */}
      {result && result.map((dish, i) => {
        const rating = getRating(dish.protein, dish.carbs)
        return (
          <div
            key={dish.name + i}
            style={{
              ...styles.card,
              opacity: showAnim ? 1 : 0,
              animation: showAnim ? `fadeInUp 0.5s ease ${i * 0.15}s both` : 'none',
            }}
          >
            <div style={styles.cardEmoji}>{dish.emoji}</div>
            <div style={styles.cardBody}>
              <div style={styles.cardHeader}>
                <span style={styles.cardName}>{dish.name}</span>
                <span style={{ ...styles.ratingBadge, color: rating.color, background: rating.bg }}>
                  {rating.grade}
                </span>
                <span style={styles.categoryBadge}>{dish.category}</span>
              </div>
              <div style={styles.cardNutrients}>
                <span>蛋白 <b style={{ color: '#6bcb77' }}>{dish.protein}g</b></span>
                <span>碳水 <b style={{ color: '#ffd93d' }}>{dish.carbs}g</b></span>
                <span>热量 <b style={{ color: '#ff6b6b' }}>{dish.calories}kcal</b></span>
              </div>
              {dish.tags.length > 0 && (
                <div style={styles.tagRow}>
                  {dish.tags.map(t => <span key={t} style={styles.tag}>{t}</span>)}
                </div>
              )}
            </div>
          </div>
        )
      })}

      {/* 营养汇总 */}
      {result && (
        <div style={{
          ...styles.summary,
          opacity: showAnim ? 1 : 0,
          animation: showAnim ? 'fadeInUp 0.5s ease 0.5s both' : 'none',
        }}>
          <div style={styles.summaryItem}>
            <div style={{ ...styles.summaryValue, color: '#6bcb77' }}>{totalProtein}g</div>
            <div style={styles.summaryLabel}>总蛋白</div>
          </div>
          <div style={styles.summaryItem}>
            <div style={{ ...styles.summaryValue, color: '#ffd93d' }}>{totalCarbs}g</div>
            <div style={styles.summaryLabel}>总碳水</div>
          </div>
          <div style={styles.summaryItem}>
            <div style={{ ...styles.summaryValue, color: '#ff6b6b' }}>{totalCalories}</div>
            <div style={styles.summaryLabel}>总热量(kcal)</div>
          </div>
        </div>
      )}

      {/* 历史记录 */}
      {history.length > 0 && (
        <div style={styles.section}>
          <div style={styles.sectionTitle}>📋 今日推荐记录</div>
          {history.map((h, i) => (
            <div key={i} style={styles.historyItem}>
              <div style={styles.historyDishes}>{h.dishes.join(' + ')}</div>
              <div style={styles.historyTime}>{h.time}</div>
            </div>
          ))}
        </div>
      )}

      {/* 菜单管理 */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>
          ⚙️ 菜单管理
          <span style={{ fontSize: '12px', color: '#666', fontWeight: 400 }}>({menu.length}道菜)</span>
        </div>

        <button style={styles.toggleBtn} onClick={() => setShowForm(v => !v)}>
          {showForm ? '收起' : '➕ 添加菜品'}
        </button>

        {showForm && (
          <div style={{ marginTop: '12px' }}>
            <div style={styles.formRow}>
              <input style={{ ...styles.input, maxWidth: '50px' }} placeholder="emoji" value={form.emoji}
                onChange={e => setForm(f => ({ ...f, emoji: e.target.value }))} />
              <input style={styles.input} placeholder="菜名" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              <select style={{ ...styles.input, minWidth: '80px' }} value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div style={styles.formRow}>
              <input style={styles.input} placeholder="蛋白质(g)" type="number" value={form.protein}
                onChange={e => setForm(f => ({ ...f, protein: e.target.value }))} />
              <input style={styles.input} placeholder="碳水(g)" type="number" value={form.carbs}
                onChange={e => setForm(f => ({ ...f, carbs: e.target.value }))} />
              <input style={styles.input} placeholder="热量(kcal)" type="number" value={form.calories}
                onChange={e => setForm(f => ({ ...f, calories: e.target.value }))} />
              <button style={styles.addBtn} onClick={handleAdd}>添加</button>
            </div>
          </div>
        )}

        <button style={{ ...styles.toggleBtn, marginLeft: '8px' }} onClick={() => setShowMenu(v => !v)}>
          {showMenu ? '收起菜单' : '📜 查看菜单'}
        </button>

        {showMenu && (
          <div style={{ marginTop: '12px' }}>
            {menu.map((d, i) => {
              const rating = getRating(d.protein, d.carbs)
              return (
                <div key={d.name + i} style={styles.menuItem}>
                  <span>
                    {d.emoji} {d.name}
                    <span style={{ ...styles.ratingBadge, color: rating.color, background: rating.bg, marginLeft: '6px' }}>
                      {rating.grade}
                    </span>
                    <span style={{ ...styles.categoryBadge, marginLeft: '4px' }}>{d.category}</span>
                    <span style={{ color: '#666', fontSize: '12px', marginLeft: '6px' }}>
                      P{d.protein} C{d.carbs} {d.calories}kcal
                    </span>
                  </span>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(d.name)}>删除</button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
