SELECT r.date, 0 AS type, r.id, p.name, r.qty, r.price, '' AS market,
 0 AS commission, 0 AS logistics, 0 AS ads
FROM receipt r JOIN product p ON p.id=r.product WHERE r.date<=:end
UNION ALL
SELECT s.date, 1, s.id, p.name, s.qty, s.price, l.market,
 SUM(CASE WHEN e.kind='commission' THEN e.amount ELSE 0 END),
 SUM(CASE WHEN e.kind='logistics' THEN e.amount ELSE 0 END),
 SUM(CASE WHEN e.kind='ads' THEN e.amount ELSE 0 END)
FROM sale s JOIN listing l ON l.id=s.listing JOIN product p ON p.id=l.product
LEFT JOIN expense e ON e.sale=s.id WHERE s.date<=:end
GROUP BY s.id ORDER BY 1,2,3
