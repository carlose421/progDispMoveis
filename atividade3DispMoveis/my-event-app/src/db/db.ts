import * as SQLite from "expo-sqlite";
import { drizzle} from "drizzle-orm/expo-sqlite";
import { sql } from "drizzle-orm";                 // helper SQL do core Drizzle

import { participants } from "./schema";


// Abrir banco síncrono
const expoDb = SQLite.openDatabaseSync("db.db");
export const db = drizzle(expoDb);

// Criar tabela se não existir
try {
  db.run(sql`
    CREATE TABLE IF NOT EXISTS participants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at TEXT NOT NULL
    )
  `);
  console.log("Tabela participants verificada/criada com sucesso");
} catch (error) {
  console.error("Erro ao criar tabela:", error);
}

// Inserir participante
export const addParticipant = async (p: { name: string }) => {
  try {
    const now = new Date().toISOString();
    await db.insert(participants).values({
      name: p.name,
      created_at: now,
    }).execute(); // ✅ execute() para DB síncrono
    console.log("Participante adicionado com sucesso:", p.name);
    return true;
  } catch (error) {
    console.error("Erro ao adicionar participante:", error);
    throw error;
  }
};

// Listar participantes
export const listParticipants = async () => {
  try {
    const result = await db
      .select()
      .from(participants)
      .orderBy(sql`${participants.id} DESC`) // ✅ SQL puro para desc
      .all();
    console.log("Participantes listados:", result);
    return result;
  } catch (error) {
    console.error("Erro ao listar participantes:", error);
    throw error;
  }
};

// Remover participante
export const removeParticipant = (id: number) => {
  db.delete(participants)
    .where(sql`${participants.id} = ${id}`) // ✅ SQL puro para comparação
    .execute();
};
