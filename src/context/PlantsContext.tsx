import { createContext, ReactNode, useContext, useState } from 'react';
import { Plant } from '../types';

type PlantsContextType = {
  plants: Plant[];
  addPlant: (plant: Plant) => void;
  removePlant: (id: string) => void;
  waterPlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextType | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([
    { id: '1', name: 'Cactus', place: 'Bedroom', everyDays: 7, lastWatered: Date.now(), photoUri: '' },
    { id: '2', name: 'Rose', place: 'Balcony', everyDays: 2, lastWatered: 0, photoUri: '' },
  ]);

  function addPlant(plant: Plant) {
    setPlants([...plants, plant]);
  }

  function removePlant(id: string) {
    setPlants(plants.filter((plant) => plant.id !== id));
  }

  function waterPlant(id: string) {
    setPlants(
      plants.map((plant) =>
        plant.id === id ? { ...plant, lastWatered: Date.now() } : plant
      )
    );
  }

  return (
    <PlantsContext.Provider value={{ plants, addPlant, removePlant, waterPlant }}>
      {children}
    </PlantsContext.Provider>
  );
}

export function usePlants() {
  const context = useContext(PlantsContext);
  if (!context) throw new Error('PlantsProvider is missing');
  return context;
}