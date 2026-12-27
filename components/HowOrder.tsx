import { orderSteps } from "@/data/content"

const HowOrder = () => {
  return (
    <section id="howorder" className="section bg-muted-background">
        <div className="container">
          <h2 className="mb-xl h2 uppercase">Как заказать</h2>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-md">
              {
                orderSteps.map((step) => {
                  return <div key={step.id} className="p-md flex flex-col items-start gap-md bg-background rounded-xl">
                      <span className="text-signal font-mono">{step.id}</span>
                      <h3 className="h3 uppercase min-h-[2lh] ">{step.name}</h3>
                      <p>{step.text}</p>
                  </div>
                })
              }
          </div>
        </div>
    </section>
  )
}

export default HowOrder