import { useEffect, useMemo, useState } from 'react'
import './App.css'

type PlayerStats = {
  matches: number
  goals: number
  assists: number
  keyPasses: number
  topSpeed: number
  pressing: number
  passing: number
  aerial: number
  duelsWon: number
  rating: number
}

type Player = {
  id: string
  name: string
  age: number
  position: 'FW' | 'MF' | 'DF' | 'GK'
  role: string
  club: string
  region: string
  foot: '왼발' | '오른발' | '양발'
  photoUrl: string
  height: number
  weight: number
  tags: string[]
  strengths: string[]
  aiFit: number
  stats: PlayerStats
  highlightUrl: string
  lastUpdated: string
}

type AiPick = Player & { rank: number }

const PLAYER_POOL: Player[] = [
  {
    id: 'ahn-jiho',
    name: '안지호',
    age: 17,
    position: 'FW',
    role: '폭발적인 측면 윙어',
    club: '서울 U18',
    region: '서울',
    foot: '오른발',
    photoUrl: 'https://via.placeholder.com/96x96?text=FW',
    height: 178,
    weight: 67,
    tags: ['하이프레싱', '측면침투', '세컨드톱'],
    strengths: ['첫 스텝이 빠른 볼 운반', '하프 스페이스 침투와 컷백', '전방 압박 적극 참여'],
    aiFit: 91,
    stats: {
      matches: 21,
      goals: 14,
      assists: 9,
      keyPasses: 28,
      topSpeed: 34.2,
      pressing: 88,
      passing: 82,
      aerial: 55,
      duelsWon: 60,
      rating: 91,
    },
    highlightUrl: 'https://www.youtube.com/embed/3Tt4S8WbNyc',
    lastUpdated: '2024-02-10',
  },
  {
    id: 'lee-soomin',
    name: '이수민',
    age: 18,
    position: 'MF',
    role: '레지스타 겸 딥라잉 플레이메이커',
    club: '부산 U18',
    region: '부산',
    foot: '양발',
    photoUrl: 'https://via.placeholder.com/96x96?text=MF',
    height: 180,
    weight: 72,
    tags: ['빌드업', '롱패스', '템포조절'],
    strengths: ['양발 롱패스 정확도', '압박 회피 후 템포 전환', '뒷공간 바라보는 가로지르기'],
    aiFit: 89,
    stats: {
      matches: 24,
      goals: 4,
      assists: 11,
      keyPasses: 42,
      topSpeed: 30.1,
      pressing: 75,
      passing: 90,
      aerial: 63,
      duelsWon: 68,
      rating: 89,
    },
    highlightUrl: 'https://www.youtube.com/embed/5AQf5RkcM0I',
    lastUpdated: '2024-01-28',
  },
  {
    id: 'park-dowon',
    name: '박도원',
    age: 16,
    position: 'DF',
    role: '왼발 센터백',
    club: '대전 U17',
    region: '대전',
    foot: '왼발',
    photoUrl: 'https://via.placeholder.com/96x96?text=DF',
    height: 185,
    weight: 76,
    tags: ['라인리딩', '빌드업', '세트피스'],
    strengths: ['높은 라인 커버링', '왼발 롱킥 전개', '세트피스 가담 헤더 득점'],
    aiFit: 86,
    stats: {
      matches: 22,
      goals: 2,
      assists: 1,
      keyPasses: 14,
      topSpeed: 32.4,
      pressing: 84,
      passing: 78,
      aerial: 82,
      duelsWon: 74,
      rating: 86,
    },
    highlightUrl: 'https://www.youtube.com/embed/0p8u3Hrdz7s',
    lastUpdated: '2024-02-02',
  },
  {
    id: 'choi-hanul',
    name: '최하늘',
    age: 17,
    position: 'GK',
    role: '스위퍼 키퍼',
    club: '제주 U18',
    region: '제주',
    foot: '양발',
    photoUrl: 'https://via.placeholder.com/96x96?text=GK',
    height: 188,
    weight: 78,
    tags: ['스위퍼', '수비라인커버', '킥 빌드업'],
    strengths: ['수비 뒷공간 커버 타이밍', '짧은 패스 빌드업', '전진 포지셔닝으로 세이브 범위 확대'],
    aiFit: 84,
    stats: {
      matches: 19,
      goals: 0,
      assists: 2,
      keyPasses: 9,
      topSpeed: 29.8,
      pressing: 72,
      passing: 81,
      aerial: 80,
      duelsWon: 66,
      rating: 84,
    },
    highlightUrl: 'https://www.youtube.com/embed/2g811Eo7K8U',
    lastUpdated: '2024-02-08',
  },
  {
    id: 'jung-minseo',
    name: '정민서',
    age: 17,
    position: 'MF',
    role: '박스투박스 8번',
    club: '광주 U18',
    region: '광주',
    foot: '오른발',
    photoUrl: 'https://via.placeholder.com/96x96?text=MF',
    height: 182,
    weight: 75,
    tags: ['박스투박스', '프레싱', '세컨드볼'],
    strengths: ['롱커버 후 세컨드볼 회수', '직선적인 드라이브', '후방 압박 시 전진 수비'],
    aiFit: 87,
    stats: {
      matches: 23,
      goals: 6,
      assists: 5,
      keyPasses: 21,
      topSpeed: 33.5,
      pressing: 90,
      passing: 77,
      aerial: 70,
      duelsWon: 79,
      rating: 87,
    },
    highlightUrl: 'https://www.youtube.com/embed/kJQP7kiw5Fk',
    lastUpdated: '2024-02-05',
  },
  {
    id: 'kim-ray',
    name: '김레이',
    age: 16,
    position: 'FW',
    role: '역습형 세컨드톱',
    club: '수원 U17',
    region: '수원',
    foot: '양발',
    photoUrl: 'https://via.placeholder.com/96x96?text=FW',
    height: 176,
    weight: 65,
    tags: ['침투', '톱', '연계'],
    strengths: ['양발 퍼스트 터치로 빠른 전환', '라인 깨는 대각 침투', '좁은 공간 원터치 연계'],
    aiFit: 88,
    stats: {
      matches: 20,
      goals: 11,
      assists: 7,
      keyPasses: 19,
      topSpeed: 35.1,
      pressing: 82,
      passing: 79,
      aerial: 58,
      duelsWon: 62,
      rating: 88,
    },
    highlightUrl: 'https://www.youtube.com/embed/VYOjWnS4cMY',
    lastUpdated: '2024-02-12',
  },
]

function App() {
  const [position, setPosition] = useState<'all' | Player['position']>('all')
  const [region, setRegion] = useState('all')
  const [foot, setFoot] = useState<'all' | Player['foot']>('all')
  const [minAge, setMinAge] = useState(15)
  const [maxAge, setMaxAge] = useState(19)
  const [keyword, setKeyword] = useState('')
  const [needs, setNeeds] = useState('하이 프레싱, 측면 침투, 빠른 전환')
  const [selectedId, setSelectedId] = useState(PLAYER_POOL[0]?.id ?? '')
  const [viewMode, setViewMode] = useState<'dashboard' | 'search' | 'favorites' | 'detail'>('search')
  const [favorites, setFavorites] = useState<string[]>([])

  const filteredPlayers = useMemo(() => {
    const text = keyword.trim().toLowerCase()
    return PLAYER_POOL.filter((player) => {
      const matchesPosition = position === 'all' || player.position === position
      const matchesRegion = region === 'all' || player.region === region
      const matchesFoot = foot === 'all' || player.foot === foot
      const matchesAge = player.age >= minAge && player.age <= maxAge
      const matchesText =
        !text ||
        [player.name, player.role, player.tags.join(' '), player.club]
          .join(' ')
          .toLowerCase()
          .includes(text)

      return matchesPosition && matchesRegion && matchesFoot && matchesAge && matchesText
    })
  }, [position, region, foot, minAge, maxAge, keyword])

  useEffect(() => {
    if (!filteredPlayers.find((player) => player.id === selectedId)) {
      setSelectedId(filteredPlayers[0]?.id ?? PLAYER_POOL[0]?.id ?? '')
    }
  }, [filteredPlayers, selectedId])

  const selectedPlayer =
    filteredPlayers.find((player) => player.id === selectedId) ||
    PLAYER_POOL.find((player) => player.id === selectedId) ||
    filteredPlayers[0] ||
    PLAYER_POOL[0]

  const aiPicks: AiPick[] = useMemo(() => {
    const pool = filteredPlayers.length ? filteredPlayers : PLAYER_POOL
    const text = `${needs} ${keyword}`.toLowerCase()

    const scored = pool
      .map((player) => {
        let score = player.aiFit
        player.tags.forEach((tag) => {
          if (text.includes(tag.toLowerCase())) {
            score += 6
          }
        })
        if (text.includes('프레싱')) {
          score += player.stats.pressing / 20
        }
        if (text.includes('패스') || text.includes('빌드업')) {
          score += player.stats.passing / 25
        }
        if (text.includes('스피드') || text.includes('침투')) {
          score += player.stats.topSpeed / 10
        }
        return { player, score }
      })
      .sort((a, b) => b.score - a.score)

    return scored.slice(0, 10).map(({ player }, index) => ({ ...player, rank: index + 1 }))
  }, [filteredPlayers, keyword, needs])

  const favoritePlayers = useMemo(
    () => PLAYER_POOL.filter((player) => favorites.includes(player.id)),
    [favorites]
  )

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]))
  }

  const resetFilters = () => {
    setPosition('all')
    setRegion('all')
    setFoot('all')
    setMinAge(15)
    setMaxAge(19)
    setKeyword('')
  }

  const summaryText = `조건: ${
    position === 'all' ? '전체 포지션' : position
  } / ${foot === 'all' ? '양발 포함' : foot} / ${minAge}-${maxAge}세${
    region !== 'all' ? ` / ${region}` : ''
  }`

  const renderDashboard = () => (
    <section className="panel ai">
      <div className="panel-head">
        <div>
          <p className="label">AI</p>
          <h3>선수 추천</h3>
        </div>
      </div>

      <div className="ai-prompt">
        <p className="small-label">내가 찾는 선수</p>
        <p className="ai-prompt-text">{needs || '조건을 입력하면 AI가 선수를 추천합니다.'}</p>
        {(keyword || position !== 'all' || foot !== 'all' || region !== 'all') && (
          <p className="ai-prompt-sub">{summaryText}</p>
        )}
      </div>

      <section className="columns">
        <div className="panel list">
          <div className="panel-head">
            <div>
              <p className="label">AI 추천 리스트</p>
              <h3>상위 {aiPicks.length}명</h3>
            </div>
          </div>
          <div className="player-list">
            {aiPicks.map((player) => (
              <button
                key={player.id}
                className="player-card"
                onClick={() => {
                  setSelectedId(player.id)
                  if (window.innerWidth <= 768) {
                    setViewMode('detail')
                  }
                }}
              >
                <div className="card-head">
                  <div className="player-main">
                    <img
                      className="player-photo"
                      src={player.photoUrl}
                      alt={`${player.name} 프로필`}
                    />
                    <div>
                      <p className="player-name">
                        #{player.rank} {player.name}
                      </p>
                      <p className="player-role">
                        {player.role} · {player.club}
                      </p>
                    </div>
                  </div>
                  <div className="card-head-right">
                    <span className="pill">{player.position}</span>
                    <button
                      type="button"
                      className={`fav-toggle ${favorites.includes(player.id) ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(player.id)
                      }}
                    >
                      {favorites.includes(player.id) ? '★' : '☆'}
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="meta">
                    <span>{player.age}세</span>
                    <span>{player.region}</span>
                    <span>{player.foot}</span>
                  </div>
                  <div className="tag-row">
                    {player.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="card-stats">
                  <span>Fit {player.aiFit}</span>
                  <span>Goals {player.stats.goals}</span>
                  <span>Assists {player.stats.assists}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
        {renderPlayerPreview()}
      </section>
    </section>
  )

  const renderPlayerPreview = () => {
    if (!selectedPlayer) return null

    return (
      <div className="panel basic-detail">
        <div className="panel-head">
          <div>
            <p className="label">선수 정보</p>
            <h3>{selectedPlayer.name}</h3>
          </div>
        </div>
        <div className="basic-detail-body">
          <div className="basic-header">
            <img
              className="detail-photo"
              src={selectedPlayer.photoUrl}
              alt={`${selectedPlayer.name} 프로필`}
            />
            <div>
              <p className="player-role">
                {selectedPlayer.role} · {selectedPlayer.club}
              </p>
              <div className="badge-row">
                <span className="badge">{selectedPlayer.position}</span>
                <span className="badge">{selectedPlayer.foot}</span>
                <span className="badge">{selectedPlayer.age}세</span>
              </div>
            </div>
          </div>
          <div className="tag-row">
            {selectedPlayer.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
          <div className="basic-metrics">
            <div>
              <p className="small-label">시즌</p>
              <p className="record-num">
                {selectedPlayer.stats.matches}경기 {selectedPlayer.stats.goals}G {selectedPlayer.stats.assists}A
              </p>
            </div>
            <div>
              <p className="small-label">평점</p>
              <p className="record-num">{selectedPlayer.stats.rating}</p>
            </div>
          </div>
          <button className="ghost" onClick={() => setViewMode('detail')}>
            전체 프로필 보기
          </button>
        </div>
      </div>
    )
  }

  const renderSearch = () => (
    <>
      <section className="panel filters">
        <div className="panel-head">
          <div>
            <p className="label">검색 필터</p>
            <h3>조건 설정</h3>
          </div>
          <div className="panel-actions">
            <button className="ghost" onClick={resetFilters}>
              조건 초기화
            </button>
          </div>
        </div>
        <div className="filter-grid">
          <label className="field">
            <span className="small-label">포지션</span>
            <select value={position} onChange={(e) => setPosition(e.target.value as any)}>
              <option value="all">전체</option>
              <option value="FW">FW</option>
              <option value="MF">MF</option>
              <option value="DF">DF</option>
              <option value="GK">GK</option>
            </select>
          </label>
          <label className="field">
            <span className="small-label">주발</span>
            <select value={foot} onChange={(e) => setFoot(e.target.value as any)}>
              <option value="all">상관 없음</option>
              <option value="오른발">오른발</option>
              <option value="왼발">왼발</option>
              <option value="양발">양발</option>
            </select>
          </label>
          <label className="field">
            <span className="small-label">지역</span>
            <select value={region} onChange={(e) => setRegion(e.target.value)}>
              <option value="all">전국</option>
              <option value="서울">서울</option>
              <option value="부산">부산</option>
              <option value="대전">대전</option>
              <option value="제주">제주</option>
              <option value="광주">광주</option>
              <option value="수원">수원</option>
            </select>
          </label>
          <div className="field age">
            <span className="small-label">연령</span>
            <div className="age-inputs">
              <input
                type="number"
                min={14}
                max={25}
                value={minAge}
                onChange={(e) => setMinAge(Number(e.target.value))}
              />
              <span className="dash">~</span>
              <input
                type="number"
                min={14}
                max={25}
                value={maxAge}
                onChange={(e) => setMaxAge(Number(e.target.value))}
              />
            </div>
          </div>
          <label className="field">
            <span className="small-label">검색 키워드</span>
            <input
              type="text"
              placeholder="예: 침투, 패스, 세컨드볼"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </label>
          <label className="field span-2">
            <span className="small-label">필요 선수 조건 / 전술 메모 (AI 참고)</span>
            <textarea
              placeholder="예: 하프라인에서 전방 압박, 양발 빌드업, 빠른 전환이 가능한 선수"
              value={needs}
              onChange={(e) => setNeeds(e.target.value)}
              rows={2}
            />
          </label>
        </div>
        <p className="filter-summary">{summaryText}</p>
      </section>

      <section className="columns">
        <div className="panel list">
          <div className="panel-head">
            <div>
              <p className="label">검색 결과</p>
              <h3>
                필터 결과 {filteredPlayers.length}명
                {filteredPlayers.length === 0 && ' · 다른 조건을 시도하세요'}
              </h3>
            </div>
          </div>
          <div className="player-list">
            {filteredPlayers.length === 0 && (
              <p className="muted">조건에 맞는 선수가 없습니다.</p>
            )}
            {filteredPlayers.map((player) => (
              <button
                key={player.id}
                className="player-card"
                onClick={() => {
                  setSelectedId(player.id)
                }}
              >
                <div className="card-head">
                  <div className="player-main">
                    <img
                      className="player-photo"
                      src={player.photoUrl}
                      alt={`${player.name} 프로필`}
                    />
                    <div>
                      <p className="player-name">{player.name}</p>
                      <p className="player-role">
                        {player.role} · {player.club}
                      </p>
                    </div>
                  </div>
                  <div className="card-head-right">
                    <span className="pill">{player.position}</span>
                    <button
                      type="button"
                      className={`fav-toggle ${favorites.includes(player.id) ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(player.id)
                      }}
                    >
                      {favorites.includes(player.id) ? '★' : '☆'}
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="meta">
                    <span>{player.age}세</span>
                    <span>{player.region}</span>
                    <span>{player.foot}</span>
                  </div>
                  <div className="tag-row">
                    {player.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="card-stats">
                  <span>평점 {player.stats.rating}</span>
                  <span>Goals {player.stats.goals}</span>
                  <span>Assists {player.stats.assists}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
        {renderPlayerPreview()}
      </section>
    </>
  )

  const renderFavorites = () => (
    <section className="columns">
      <div className="panel favorites list">
        <div className="panel-head">
          <div>
            <p className="label">관심 선수</p>
            <h3>{favoritePlayers.length}명</h3>
          </div>
        </div>
        {favoritePlayers.length === 0 ? (
          <p className="muted">등록된 관심 선수가 없습니다.</p>
        ) : (
          <div className="favorite-list">
            {favoritePlayers.map((player) => (
              <button
                key={player.id}
                className="favorite-card"
                onClick={() => {
                  setSelectedId(player.id)
                  if (window.innerWidth <= 768) {
                    setViewMode('detail')
                  }
                }}
              >
                <div className="favorite-main">
                  <img
                    className="favorite-photo"
                    src={player.photoUrl}
                    alt={`${player.name} 프로필`}
                  />
                  <div>
                    <p className="player-name">{player.name}</p>
                    <p className="player-role">
                      {player.role} · {player.club}
                    </p>
                  </div>
                </div>
                <div className="favorite-meta">
                  <span className="pill">{player.position}</span>
                  <span className="favorite-fit">Fit {player.aiFit}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      {renderPlayerPreview()}
    </section>
  )

  const renderDetail = () => {
    if (!selectedPlayer) return null

    return (
      <section className="detail-page">
        <div className="detail-page-header">
          <div className="detail-actions">
            <button className="ghost back" onClick={() => setViewMode('search')}>
              ← 리스트로
            </button>
            <button
              className={`ghost fav-detail ${
                favorites.includes(selectedPlayer.id) ? 'active' : ''
              }`}
              onClick={() => toggleFavorite(selectedPlayer.id)}
            >
              {favorites.includes(selectedPlayer.id) ? '★ 관심 해제' : '☆ 관심 등록'}
            </button>
          </div>
          <div className="detail-title">
            <div className="detail-title-main">
              <img
                className="detail-photo"
                src={selectedPlayer.photoUrl}
                alt={`${selectedPlayer.name} 프로필`}
              />
              <div>
                <p className="label">선수 상세 프로필</p>
                <h2>{selectedPlayer.name}</h2>
                <p className="muted">
                  {selectedPlayer.role} · {selectedPlayer.club} · {selectedPlayer.region}
                </p>
              </div>
            </div>
          </div>
          <div className="detail-header-meta">
            <div className="badge-row">
              <span className="badge">{selectedPlayer.position}</span>
              <span className="badge">{selectedPlayer.foot}</span>
              <span className="badge">{selectedPlayer.age}세</span>
              <span className="badge">업데이트 {selectedPlayer.lastUpdated}</span>
            </div>
            <div className="detail-summary-row">
              <div>
                <p className="small-label">최근 시즌 요약</p>
                <p className="detail-summary-main">
                  경기 {selectedPlayer.stats.matches} · 골 {selectedPlayer.stats.goals} · 도움{' '}
                  {selectedPlayer.stats.assists}
                </p>
              </div>
              <div className="detail-summary-fit">
                <p className="small-label">AI Fit</p>
                <p className="detail-fit-score">{selectedPlayer.aiFit}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-layout">
          <div className="detail-main">
            <div className="info-card">
              <h4>프로필 & 특징</h4>
              <div className="info-pairs">
                <div>
                  <p className="small-label">신장/체중</p>
                  <p>
                    {selectedPlayer.height}cm · {selectedPlayer.weight}kg
                  </p>
                </div>
                <div>
                  <p className="small-label">주요 태그</p>
                  <div className="tag-row">
                    {selectedPlayer.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="strengths">
                {selectedPlayer.strengths.map((item) => (
                  <p key={item}>• {item}</p>
                ))}
              </div>
            </div>

            <div className="metrics">
              <h4>핵심 지표</h4>
              <div className="metric-row">
                <span>평점</span>
                <div className="bar">
                  <span style={{ width: `${selectedPlayer.stats.rating}%` }} />
                </div>
                <strong>{selectedPlayer.stats.rating}</strong>
              </div>
              <div className="metric-row">
                <span>프레싱</span>
                <div className="bar">
                  <span style={{ width: `${selectedPlayer.stats.pressing}%` }} />
                </div>
                <strong>{selectedPlayer.stats.pressing}</strong>
              </div>
              <div className="metric-row">
                <span>패스</span>
                <div className="bar">
                  <span style={{ width: `${selectedPlayer.stats.passing}%` }} />
                </div>
                <strong>{selectedPlayer.stats.passing}</strong>
              </div>
              <div className="metric-row">
                <span>스피드</span>
                <div className="bar">
                  <span
                    style={{ width: `${Math.min(selectedPlayer.stats.topSpeed * 2, 100)}%` }}
                  />
                </div>
                <strong>{selectedPlayer.stats.topSpeed} km/h</strong>
              </div>
            </div>

            <div className="record">
              <h4>경기 기록</h4>
              <div className="record-grid">
                <div>
                  <p className="small-label">경기</p>
                  <p className="record-num">{selectedPlayer.stats.matches}</p>
                </div>
                <div>
                  <p className="small-label">득점</p>
                  <p className="record-num">{selectedPlayer.stats.goals}</p>
                </div>
                <div>
                  <p className="small-label">도움</p>
                  <p className="record-num">{selectedPlayer.stats.assists}</p>
                </div>
                <div>
                  <p className="small-label">키패스</p>
                  <p className="record-num">{selectedPlayer.stats.keyPasses}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-side">
            <div className="highlight">
              <div className="panel-head">
                <div>
                  <p className="label">유튜브 하이라이트</p>
                  <h4>{selectedPlayer.name} 경기 클립</h4>
                </div>
              </div>
              <div className="video-frame">
                <iframe
                  src={`${selectedPlayer.highlightUrl}?rel=0`}
                  title={`${selectedPlayer.name} highlight`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <div className="page">
      <div className="app-shell">
        <aside className="sidebar">
          <div className="sidebar-header">
            <p className="eyebrow">Football Connect</p>
            <h1 className="sidebar-title">Youth Radar</h1>
          </div>
          <nav className="sidebar-nav">
            <button
              type="button"
              className={`sidebar-tab ${viewMode === 'dashboard' ? 'active' : ''}`}
              onClick={() => setViewMode('dashboard')}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="tab-icon"
              >
                <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
                <path d="M12 12 2.1 12.1" />
                <path d="M12 12 18.4 5.6" />
                <path d="M12 12 5.6 18.4" />
              </svg>
              AI 추천
            </button>
            <button
              type="button"
              className={`sidebar-tab ${viewMode === 'search' ? 'active' : ''}`}
              onClick={() => setViewMode('search')}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="tab-icon"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              선수 검색
            </button>
            <button
              type="button"
              className={`sidebar-tab ${viewMode === 'favorites' ? 'active' : ''}`}
              onClick={() => setViewMode('favorites')}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="tab-icon"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              관심 선수
            </button>
          </nav>
        </aside>

        <main className="main">
          <header className="mobile-header">
            <p className="eyebrow">Football Connect</p>
            <h1>Youth Radar</h1>
          </header>
          {viewMode === 'dashboard' && renderDashboard()}
          {viewMode === 'search' && renderSearch()}
          {viewMode === 'favorites' && renderFavorites()}
          {viewMode === 'detail' && renderDetail()}
        </main>
      </div>
    </div>
  )
}

export default App
