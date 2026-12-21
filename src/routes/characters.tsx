
import {
  createFileRoute,
  Outlet,
  redirect,
} from '@tanstack/react-router'

export const Route = createFileRoute('/characters')({
  validateSearch: (search: Record<string, unknown>) => {
    const page = Number(search.page)

    return {
      page:
        Number.isInteger(page) && page > 0
          ? page
          : 1,

      ...(typeof search.search === 'string' && search.search.trim()
        ? { search: search.search.trim() }
        : {}),
    }
  },

  beforeLoad: ({ location, search }) => {
    if (!location.searchStr.includes('page=')) {
      throw redirect({
        to: '/characters',
        search,
        replace: true,
      })
    }
  },

  component: CharactersLayout,
})

function CharactersLayout() {
  const { page, search } = Route.useSearch()

  return (
    <div>
      <h1>Rick & Morty Characters</h1>

      <p>Current page: {page}</p>
      {search && <p>Search: {search}</p>}

      <Outlet />
    </div>
  )
}
