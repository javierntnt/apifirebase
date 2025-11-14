
import React, { useState, useEffect } from 'react';
import { Alert, ActivityIndicator, ScrollView, TouchableOpacity, Image, Text, View, StyleSheet } from 'react-native';

// Juego de memoria Digimon Memory
export default function DigimonMemory() {
  const [cards, setCards] = useState([]); // cartas en juego
  const [flipped, setFlipped] = useState([]); // índices de cartas volteadas
  const [matched, setMatched] = useState([]); // índices de cartas encontradas
  const [moves, setMoves] = useState(0);
  const [loading, setLoading] = useState(true);
  const [win, setWin] = useState(false);

  // Cargar 8 digimon aleatorios y duplicarlos para formar 16 cartas
  useEffect(() => {
    cargarCartas();
  }, []);

  const cargarCartas = () => { 
      .then(data => {
        // Selecciona 8 digimon aleatorios únicos
        const seleccionados = [];
        while (seleccionados.length < 8) {
          const d = data[Math.floor(Math.random() * data.length)];
          if (!seleccionados.find(x => x.name === d.name)) seleccionados.push(d);
        }
        // Duplica y mezcla
        const cartas = [...seleccionados, ...seleccionados]
          .map((digi, idx) => ({ ...digi, key: digi.name + '_' + idx }))
          .sort(() => Math.random() - 0.5);
        setCards(cartas);
        setFlipped(Array.from({length:16},(_,i)=>i)); // mostrar todas al inicio
        setMatched([]);
        setMoves(0);
        setWin(false);
        setTimeout(() => {
          setFlipped([]); // ocultar todas tras 1.5 segundos
          setLoading(false);
        }, 1500);
      })
      .catch(() => {
        Alert.alert("Error", "No se pudo cargar la API de Digimon");
        setLoading(false);
      });
  };

  // Lógica de volteo de cartas
  const handleFlip = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(idx) || win) return;
    const nuevos = [...flipped, idx];
    setFlipped(nuevos);
    if (nuevos.length === 2) {
      setMoves(m => m + 1);
      const [i1, i2] = nuevos;
      if (cards[i1].name === cards[i2].name) {
        setTimeout(() => {
          setMatched(prev => [...prev, i1, i2]);
          setFlipped([]);
        }, 700);
        if (matched.length + 2 === cards.length) {
          setTimeout(() => setWin(true), 800);
        }
      } else {
        setTimeout(() => setFlipped([]), 900);
      }
    }
  };

  // Reiniciar juego
  const restart = () => {
    cargarCartas();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🧠 Digimon Memory</Text>
      <Text style={styles.subtitle}>Encuentra los 8 pares de Digimon</Text>
      <Text style={styles.stats}>Intentos: {moves}</Text>
      {loading && <ActivityIndicator size="large" />}
      <View style={styles.grid}>
        {cards.map((card, idx) => (
          <TouchableOpacity
            key={card.key}
            style={[styles.card, flipped.includes(idx) || matched.includes(idx) ? styles.cardUp : styles.cardDown]}
            onPress={() => handleFlip(idx)}
            activeOpacity={0.8}
            disabled={flipped.length === 2 || flipped.includes(idx) || matched.includes(idx) || win || loading}
          >
            {(flipped.includes(idx) || matched.includes(idx)) ? (
              <View style={styles.cardContent}>
                <Image source={{ uri: card.img }} style={styles.cardImg} />
                <Text style={styles.cardName}>{card.name}</Text>
              </View>
            ) : (
              <View style={styles.cardBack} />
            )}
          </TouchableOpacity>
        ))}
      </View>
      {win && (
        <View style={styles.winBox}>
          <Text style={styles.winText}>¡Ganaste! Intentos: {moves}</Text>
          <TouchableOpacity style={styles.restartBtn} onPress={restart}>
            <Text style={styles.restartBtnText}>Jugar otra vez</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#222", minHeight: "100%", alignItems: "center", padding: 20 },
  title: { fontSize: 28, color: "white", marginBottom: 10, fontWeight: "bold" },
  subtitle: { fontSize: 18, color: "#eee", marginBottom: 10 },
  stats: { color: "#fff", marginBottom: 10, fontSize: 16 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", marginBottom: 20 },
  card: { width: 70, height: 95, margin: 6, borderRadius: 10, alignItems: "center", justifyContent: "center", backgroundColor: "#444" },
  cardUp: { backgroundColor: "#fff", borderWidth: 2, borderColor: "#00caff" },
  cardDown: { backgroundColor: "#444" },
  cardContent: { alignItems: "center" },
  cardImg: { width: 60, height: 60, marginBottom: 4 },
  cardName: { fontSize: 13, color: "#222", fontWeight: "bold" },
  cardBack: { width: 60, height: 60, backgroundColor: "#00caff", borderRadius: 8 },
  winBox: { alignItems: "center", marginTop: 20 },
  winText: { color: "#0f0", fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  restartBtn: { backgroundColor: "orange", padding: 10, borderRadius: 6 },
  restartBtnText: { color: "black", fontWeight: "bold", fontSize: 16 },
});