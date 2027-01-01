import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Plant } from '../types';

type PlantsContextType = {
  plants: Plant[];
  loading: boolean;
  addPlant: (plant: Plant) => void;
  removePlant: (id: string) => void;
  waterPlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextType | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);

  // Load once, when the app starts
  useEffect(() => {
    async function load() {
      const saved = await AsyncStorage.getItem('plants');
      if (saved) setPlants(JSON.parse(saved));
      setLoading(false);
    }
    load();
  }, []);

  // Save every time the list changes, after loading
  useEffect(() => {
    if (!loading) AsyncStorage.setItem('plants', JSON.stringify(plants));
  }, [plants, loading]);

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
    <PlantsContext.Provider value={{ plants, loading, addPlant, removePlant, waterPlant }}>
      {children}
    </PlantsContext.Provider>
  );
}

export function usePlants() {
  const context = useContext(PlantsContext);
  if (!context) throw new Error('PlantsProvider is missing');
  return context;
}