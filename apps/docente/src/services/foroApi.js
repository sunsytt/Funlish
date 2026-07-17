import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:7000',
    headers: {
        'Content-Type': 'application/json'
    }
});

export const foroApi = {
    listarPorGrupo: async (grupoId) => {
        const respuesta = await API.get(`/grupos/${grupoId}/publicaciones`);
        return respuesta.data;
    },

    crear: async (grupoId, datosPublicacion) => {
        const respuesta = await API.post(`/grupos/${grupoId}/publicaciones`, datosPublicacion);
        return respuesta.data;
    },

    actualizar: async (publicacionId, datosActualizados) => {
        const respuesta = await API.put(`/publicaciones/${publicacionId}`, datosActualizados);
        return respuesta.data;
    },

    eliminar: async (publicacionId) => {
        const respuesta = await API.delete(`/publicaciones/${publicacionId}`);
        return respuesta.data;
    },

    comentar: async (publicacionId, datosComentario) => {
        const respuesta = await API.post(`/publicaciones/${publicacionId}/comentarios`, datosComentario);
        return respuesta.data;
    },

    eliminarComentario: async (publicacionId, comentarioId) => {
        const respuesta = await API.delete(`/publicaciones/${publicacionId}/comentarios/${comentarioId}`);
        return respuesta.data;
    }
};