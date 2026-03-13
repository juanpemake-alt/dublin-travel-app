import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { MapPin, Camera, Footprints, Train, Beer } from "lucide-react";
import { motion } from "framer-motion";

/*
VERSION 2 – VISUAL TRAVEL WEBAPP
Guía interactiva de viaje a Dublín

Diseñada para ser desplegada fácilmente en:

* Vercel
* Netlify
* StackBlitz

Para compartir:

1. Copiar este archivo como /app/page.tsx o /src/App.jsx
2. Subir proyecto a [https://vercel.com](https://vercel.com)
3. Obtendrás un enlace público tipo:
   [https://dublin-trip.vercel.app](https://dublin-trip.vercel.app)
   */

const days = [
{
id: "day1",
title: "Día 1 – Centro histórico",
walk: "8 km",
places: [
{
name: "Trinity College & Book of Kells",
img: "[https://images.unsplash.com/photo-1590089415225-401ed6f9db8e](https://images.unsplash.com/photo-1590089415225-401ed6f9db8e)",
desc: "Universidad fundada en 1592. La Long Room Library es uno de los espacios más impresionantes de Europa."
},
{
name: "Grafton Street",
img: "[https://images.unsplash.com/photo-1603386329225-868f9b1ee6c4](https://images.unsplash.com/photo-1603386329225-868f9b1ee6c4)",
desc: "Calle peatonal llena de músicos y ambiente."
},
{
name: "Christ Church Cathedral",
img: "[https://images.unsplash.com/photo-1596464716127-f2a82984de30](https://images.unsplash.com/photo-1596464716127-f2a82984de30)",
desc: "Catedral medieval con cripta espectacular."
},
{
name: "Temple Bar",
img: "[https://images.unsplash.com/photo-1600866816710-35a82a0b2c4c](https://images.unsplash.com/photo-1600866816710-35a82a0b2c4c)",
desc: "Zona más famosa de pubs. Muy turístico pero imprescindible verlo."
}
]
},

{
id: "day2",
title: "Día 2 – Historia y Guinness",
walk: "8 km",
places: [
{
name: "St Patrick's Cathedral",
img: "[https://images.unsplash.com/photo-1593351415075-3bac9f45a38a](https://images.unsplash.com/photo-1593351415075-3bac9f45a38a)",
desc: "La catedral más grande de Irlanda."
},
{
name: "Guinness Storehouse",
img: "[https://images.unsplash.com/photo-1598970434795-0c54fe7c0642](https://images.unsplash.com/photo-1598970434795-0c54fe7c0642)",
desc: "Experiencia interactiva sobre la cerveza más famosa de Irlanda."
}
]
},

{
id: "day3",
title: "Excursión – Howth",
walk: "9 km",
places: [
{
name: "Howth Harbour",
img: "[https://images.unsplash.com/photo-1590247813693-5541d1c609fd](https://images.unsplash.com/photo-1590247813693-5541d1c609fd)",
desc: "Pueblo pesquero pintoresco a 30 min en DART."
},
{
name: "Howth Cliff Walk",
img: "[https://images.unsplash.com/photo-1507525428034-b723cf961d3e](https://images.unsplash.com/photo-1507525428034-b723cf961d3e)",
desc: "Ruta de acantilados espectacular con vistas del mar de Irlanda."
}
]
},

{
id: "day4",
title: "Wicklow & Glendalough",
walk: "6 km",
places: [
{
name: "Wicklow Mountains",
img: "[https://images.unsplash.com/photo-1501785888041-af3ef285b470](https://images.unsplash.com/photo-1501785888041-af3ef285b470)",
desc: "Montañas salvajes conocidas como el 'jardín de Irlanda'."
},
{
name: "Glendalough",
img: "[https://images.unsplash.com/photo-1549887534-4b0c7e5dcb4d](https://images.unsplash.com/photo-1549887534-4b0c7e5dcb4d)",
desc: "Valle glaciar con monasterio medieval y lago espectacular."
}
]
},

{
id: "day5",
title: "Historia irlandesa",
walk: "7 km",
places: [
{
name: "Kilmainham Gaol",
img: "[https://images.unsplash.com/photo-1576413237443-9d9c0b1c7e2e](https://images.unsplash.com/photo-1576413237443-9d9c0b1c7e2e)",
desc: "Prisión histórica clave en la independencia de Irlanda."
},
{
name: "Phoenix Park",
img: "[https://images.unsplash.com/photo-1600298881974-6be191ceeda1](https://images.unsplash.com/photo-1600298881974-6be191ceeda1)",
desc: "Parque gigantesco con ciervos salvajes."
}
]
}
];

function PlaceCard({ place }) {
return (
<motion.div
whileHover={{ scale: 1.02 }}
transition={{ duration: 0.2 }}
> <Card className="overflow-hidden rounded-2xl shadow-lg"> <img src={place.img} className="h-56 w-full object-cover" /> <CardContent className="p-4 space-y-2"> <h3 className="text-xl font-semibold">{place.name}</h3> <p className="text-gray-600">{place.desc}</p> </CardContent> </Card>
</motion.div>
);
}

export default function DublinTravelApp() {
const [mapVisible, setMapVisible] = useState(false);

return ( <div className="max-w-7xl mx-auto p-6 space-y-10">

```
  {/* HERO */}
  <section className="space-y-4 text-center">
    <h1 className="text-5xl font-bold">Viaje a Dublín – Guía Visual</h1>
    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
      Itinerario completo de 5 días combinando historia, pubs históricos,
      naturaleza irlandesa y excursiones espectaculares.
    </p>
  </section>

  {/* STATS */}
  <section className="grid md:grid-cols-4 gap-4">
    <Card>
      <CardContent className="flex gap-3 items-center p-4">
        <Footprints />
        <div>
          <p className="font-semibold">Caminatas</p>
          <p>8‑10 km diarios</p>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardContent className="flex gap-3 items-center p-4">
        <Train />
        <div>
          <p className="font-semibold">Excursiones</p>
          <p>DART + rutas</p>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardContent className="flex gap-3 items-center p-4">
        <Beer />
        <div>
          <p className="font-semibold">Pubs históricos</p>
          <p>+20 en la ciudad</p>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardContent className="flex gap-3 items-center p-4">
        <Camera />
        <div>
          <p className="font-semibold">Miradores</p>
          <p>Acantilados & costa</p>
        </div>
      </CardContent>
    </Card>
  </section>

  {/* DAY TABS */}
  <Tabs defaultValue="day1">

    <TabsList className="grid grid-cols-5 w-full">
      {days.map((d) => (
        <TabsTrigger key={d.id} value={d.id}>
          {d.title}
        </TabsTrigger>
      ))}
    </TabsList>

    {days.map((day) => (
      <TabsContent key={day.id} value={day.id}>

        <div className="mt-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold">{day.title}</h2>
          <span className="text-gray-500">Caminata aprox: {day.walk}</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {day.places.map((p) => (
            <PlaceCard key={p.name} place={p} />
          ))}
        </div>

      </TabsContent>
    ))}

  </Tabs>

  {/* MAP SECTION */}
  <section className="space-y-4">

    <div className="flex justify-between items-center">
      <h2 className="text-3xl font-bold">Mapa del viaje</h2>

      <Button onClick={() => setMapVisible(!mapVisible)}>
        <MapPin className="mr-2" />
        Mostrar mapa
      </Button>
    </div>

    {mapVisible && (
      <iframe
        className="w-full h-[500px] rounded-2xl"
        src="https://maps.google.com/maps?q=dublin&t=&z=12&ie=UTF8&iwloc=&output=embed"
      />
    )}
  </section>

  {/* FOOTER */}
  <footer className="text-center text-gray-500 pt-10">
    <p>Guía interactiva de viaje a Dublín • Planificada para agosto</p>
  </footer>

</div>
```

);
}
