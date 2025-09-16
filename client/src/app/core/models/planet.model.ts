export interface Planet {
  id: number;
  planetName: string;
  planetColor: string;
  planetRadiusKM: number;
  distInMillionsKM: {
    fromSun: number;
    fromEarth: number;
  };
  description: string;
  imageUrl: string;
  imageName: string;
}

export interface CreatePlanetRequest {
  planetName: string;
  planetColor: string;
  planetRadiusKM: number;
  distInMillionsKM: {
    fromSun: number;
    fromEarth: number;
  };
  description: string;
  file?: File;
}

export interface UpdatePlanetRequest extends CreatePlanetRequest {
  id: number;
}

export interface PlanetFilters {
  searchTerm: string;
  sortField: keyof Planet | 'distInMillionsKM';
  sortDirection: 'asc' | 'desc';
  viewMode: 'grid' | 'table';
}

export interface PlanetState {
  planets: Planet[];
  filteredPlanets: Planet[];
  loading: boolean;
  error: string | null;
  filters: PlanetFilters;
  pagination: {
    currentPage: number;
    pageSize: number;
    totalItems: number;
  };
}
