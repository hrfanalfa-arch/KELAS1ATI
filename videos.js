import { load, skeletons } from '../app.js'
import { api } from '../data/api.js'
import { filterable, videoCard, bindVideoClicks } from '../components.js'

const grid = document.getElementById('grid')

load(grid, () => Promise.all([api.getVideos(), api.getCategories('videos')]), ([items, categories]) => {
  document.getElementById('count').textContent = items.length
  bindVideoClicks(grid, items)
  filterable({
    items, categories, gridEl: grid, noun: 'videos', emptyIcon: 'video',
    filtersEl: document.getElementById('filters'),
    searchEl: document.getElementById('q'),
    noteEl: document.getElementById('note'),
    fields: ['title', 'description', 'category'],
    render: (list) => { grid.innerHTML = list.map((v) => videoCard(v)).join('') },
  })
}, { skeleton: skeletons(6, 'sk-card') })
