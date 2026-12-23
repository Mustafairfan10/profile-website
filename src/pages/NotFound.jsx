import { Button, Seo } from '../components/ui/UI'
import { PageHero } from '../components/sections/Blocks'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for could not be found." />
      <meta name="robots" content="noindex" />
      <PageHero
        lines={['This page has gone', 'to press elsewhere.']}
        sub="The page you were looking for has moved or no longer exists."
        image="letterpress-blocks"
        seal
      >
        <Button to="/" variant="primary">Back to home</Button>
        <Button to="/contact" variant="outline">Contact us</Button>
      </PageHero>
    </>
  )
}
