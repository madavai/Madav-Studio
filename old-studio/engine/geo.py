"""Map projection shared by the map adapter and the footprint builder.

Natural Earth projection (Savric and others, 2011): a flat world map with gently rounded sides, drawn here
on a canvas 1000 units wide that runs from TOP to BOTTOM degrees of latitude (no Antarctica).
"""
import math

WIDTH = 1000.0
TOP, BOTTOM = 84.0, -58.0


def _raw(lon, lat):
    l, p = math.radians(lon), math.radians(lat)
    p2 = p * p
    p4 = p2 * p2
    x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)))
    y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))
    return x, y


K = WIDTH / (2 * _raw(180, 0)[0])
HEIGHT = round(K * (_raw(0, TOP)[1] - _raw(0, BOTTOM)[1]), 1)


def project(lon, lat):
    """(longitude, latitude) in degrees -> (x, y) on the canvas, one decimal."""
    lat = max(BOTTOM, min(TOP, lat))
    x, y = _raw(lon, lat)
    return round(WIDTH / 2 + x * K, 1), round(K * (_raw(0, TOP)[1] - y), 1)
