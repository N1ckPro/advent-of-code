const waypoints = 'roygbv';
export const getDistance = (start: string, end: string) => {
	const startIndex = waypoints.indexOf(start);
	const endIndex = waypoints.indexOf(end);

	return startIndex >= endIndex ? waypoints.length - (startIndex - endIndex) : endIndex - startIndex;
};
