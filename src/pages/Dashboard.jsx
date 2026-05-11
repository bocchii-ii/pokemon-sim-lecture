import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getPokemons } from '../api/pokemon'
import withAuth from '../hoc/withAuth'

const TYPE_COLORS = {
  fire: 'bg-orange-400',
  water: 'bg-blue-400',
  grass: 'bg-green-400',
  electric: 'bg-yellow-400',
  psychic: 'bg-pink-400',
  ice: 'bg-cyan-300',
  dragon: 'bg-indigo-500',
  dark: 'bg-gray-700',
  fairy: 'bg-pink-300',
  normal: 'bg-gray-400',
  fighting: 'bg-red-600',
  flying: 'bg-sky-300',
  poison: 'bg-purple-400',
  ground: 'bg-yellow-600',
  rock: 'bg-yellow-700',
  bug: 'bg-lime-500',
  ghost: 'bg-purple-700',
  steel: 'bg-slate-400',
}

function TypeBadge({ type }) {
  const color = TYPE_COLORS[type?.toLowerCase()] ?? 'bg-gray-400'
  return (
    <span className={`${color} text-white text-xs font-semibold px-2 py-0.5 rounded-full capitalize`}>
      {type}
    </span>
  )
}

function PokemonCard({ pokemon }) {
  const image =
    pokemon.image ??
    pokemon.sprite ??
    pokemon.thumbnail ??
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.pokeapi_id}.png`

  const types = pokemon.types ?? pokemon.type ?? []
  const typeList = Array.isArray(types) ? types : [types]

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-md transition p-4 flex flex-col items-center gap-3">
      <img
        src={image}
        alt={pokemon.name}
        className="w-24 h-24 object-contain"
        onError={(e) => { e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png` }}
      />
      <div className="text-center">
        <p className="text-xs text-gray-400 font-medium">#{String(pokemon.id).padStart(3, '0')}</p>
        <h3 className="text-gray-800 font-semibold capitalize">{pokemon.name}</h3>
      </div>
      <div className="flex gap-1 flex-wrap justify-center">
        {typeList.map((t, i) => (
          <TypeBadge key={i} type={typeof t === 'object' ? t.name ?? t.type : t} />
        ))}
      </div>
    </div>
  )
}

function Dashboard() {
  const { token, logout } = useAuth()
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (!token) return
    getPokemons(token)
      .then((res) => {
        const list = Array.isArray(res) ? res : res.data ?? res.pokemons ?? []
        setPokemons(list)
      })
      .catch(() => setError('Failed to load Pokémon.'))
      .finally(() => setLoading(false))
  }, [token])

  const filtered = pokemons.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-red-500 text-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Pokédex</h1>
          <div className="flex gap-5 items-center">
            <span className="text-red-100 text-sm">{pokemons.length} Pokémon</span>
          </div>
        </div>
      </header>
            <button onClick={logout}>Logout</button>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-sm px-4 py-2.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
          />
        </div>

        {/* States */}
        {loading && (
          <div className="flex justify-center items-center py-24">
            <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center text-red-500 py-12">{error}</div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center text-gray-400 py-12">No Pokémon found.</div>
        )}

        {/* Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filtered.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}



export default withAuth(Dashboard)