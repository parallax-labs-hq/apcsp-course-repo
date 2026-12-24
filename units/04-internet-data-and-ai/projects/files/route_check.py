"""route_check: tells you which places can still talk to each other.

A network is a list of links. Each link is two place letters, such as "HF".

reachable(links, start) -> list
    Inputs:  links - list of two-letter strings; start - one letter (str)
    Returns: a list of every place that start can reach, including itself.
without_link(links, link) -> list
    Returns a new list of links with that one link removed. Your list doesn't change.
without_place(links, place) -> list
    Returns a new list with every link that touches that place removed.
"""


def reachable(links, start):
    found = [start]
    for place in found:                 # found grows while we walk through it
        for link in links:
            if place == link[0] and link[1] not in found:
                found.append(link[1])
            elif place == link[1] and link[0] not in found:
                found.append(link[0])
    return found


def without_link(links, link):
    return [other for other in links if other != link]


def without_place(links, place):
    return [link for link in links if place not in link]
