import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { StyleSheetManager } from 'styled-components'
import isPropValid from '@emotion/is-prop-valid'

import { store } from './store'
import Rotas from './routes'
import { GlobalCss } from './styles'

// Props de estilo (background, variant, isActive...) não vão parar no HTML.
const shouldForwardProp = (prop: string, target: unknown) =>
  typeof target === 'string' ? isPropValid(prop) : true

const App = () => (
  <Provider store={store}>
    <StyleSheetManager shouldForwardProp={shouldForwardProp}>
      <BrowserRouter>
        <GlobalCss />
        <Rotas />
      </BrowserRouter>
    </StyleSheetManager>
  </Provider>
)

export default App
