import { db } from './config'
import { collection, addDoc, getDocs, doc, updateDoc, query, orderBy, Timestamp } from 'firebase/firestore'

export interface Lead {
  id?: string
  name: string
  email: string
  phone: string
  interest: string
  message: string
  source: string
  status: 'new' | 'contacted'
  createdAt: any
}

export const addLead = async (lead: Omit<Lead, 'id' | 'createdAt' | 'status'>) => {
  try {
    const docRef = await addDoc(collection(db, 'leads'), {
      ...lead,
      status: 'new',
      createdAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding lead:', error)
    throw error
  }
}

export const getLeads = async (): Promise<Lead[]> => {
  try {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((d: any) => ({
      id: d.id,
      ...d.data(),
    })) as Lead[]
  } catch (error) {
    console.error('Error getting leads:', error)
    return []
  }
}

export const updateLeadStatus = async (leadId: string, status: 'new' | 'contacted') => {
  try {
    await updateDoc(doc(db, 'leads', leadId), { status })
  } catch (error) {
    console.error('Error updating lead:', error)
  }
}

export const saveChatMessage = async (message: {
  role: string
  content: string
  timestamp: any
}) => {
  try {
    await addDoc(collection(db, 'messages'), message)
  } catch (error) {
    console.error('Error saving message:', error)
  }
}
