class RouteOptimizer {
  constructor(aisles, itemLocations) {
    this.aisles = aisles;
    this.itemLocations = itemLocations;
  }

  calculateDistance(pos1, pos2) {
    if (!pos1 || !pos2) return Infinity;
    const dx = pos1.x - pos2.x;
    const dy = pos1.y - pos2.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  nearestNeighbor(startPos, locations) {
    if (locations.length === 0) return [];

    const route = [];
    const unvisited = [...locations];
    let currentPos = startPos;

    while (unvisited.length > 0) {
      let nearestIndex = 0;
      let nearestDistance = Infinity;

      for (let i = 0; i < unvisited.length; i++) {
        const distance = this.calculateDistance(currentPos, unvisited[i].position);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = i;
        }
      }

      const nearest = unvisited.splice(nearestIndex, 1)[0];
      route.push(nearest);
      currentPos = nearest.position;
    }

    return route;
  }

  twoOptImprove(route) {
    if (route.length < 4) return route;

    let improved = true;
    let bestRoute = [...route];

    while (improved) {
      improved = false;

      for (let i = 0; i < bestRoute.length - 2; i++) {
        for (let j = i + 2; j < bestRoute.length; j++) {
          const currentDistance =
            this.calculateDistance(bestRoute[i].position, bestRoute[i + 1].position) +
            this.calculateDistance(bestRoute[j].position, bestRoute[(j + 1) % bestRoute.length]?.position || { x: 0, y: 0 });

          const newDistance =
            this.calculateDistance(bestRoute[i].position, bestRoute[j].position) +
            this.calculateDistance(bestRoute[i + 1].position, bestRoute[(j + 1) % bestRoute.length]?.position || { x: 0, y: 0 });

          if (newDistance < currentDistance) {
            const newRoute = [
              ...bestRoute.slice(0, i + 1),
              ...bestRoute.slice(i + 1, j + 1).reverse(),
              ...bestRoute.slice(j + 1)
            ];
            bestRoute = newRoute;
            improved = true;
          }
        }
      }
    }

    return bestRoute;
  }

  optimize(startPosition = { x: 0, y: 0 }) {
    const initialRoute = this.nearestNeighbor(startPosition, this.itemLocations);
    const optimizedRoute = this.twoOptImprove(initialRoute);

    const totalDistance = optimizedRoute.reduce((sum, location, index) => {
      if (index === 0) {
        return sum + this.calculateDistance(startPosition, location.position);
      }
      return sum + this.calculateDistance(optimizedRoute[index - 1].position, location.position);
    }, 0);

    return {
      route: optimizedRoute,
      totalDistance,
      estimatedTime: Math.ceil(totalDistance / 50) + optimizedRoute.length * 2
    };
  }

  groupByAisle() {
    const aisleGroups = {};

    this.itemLocations.forEach(location => {
      const aisleId = location.aisle_id;
      if (!aisleGroups[aisleId]) {
        aisleGroups[aisleId] = [];
      }
      aisleGroups[aisleId].push(location);
    });

    return aisleGroups;
  }
}

module.exports = RouteOptimizer;
