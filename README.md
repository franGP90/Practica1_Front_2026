Instalar dependencias:
  -Ejecutar en la terminal de la raíz del proyecto npm install.

Ejecutar Proyecto:
  -Ejecutar en la terminal de la raíz del proyecto npm run dev. 

Explicacción proyecto:

  He estructurado el proyecto mediante, dentro del src, la implementación de una carpeta para la inicialización de la api mediante axios, otra para los componentes (que son los que se piden en el enunciado) estructurados a su vez en carpetas con sus propios index.tsx y style.css. He optado por esto en vez de por poner a estos archivos el nombre propio de cada componente y no estructurarlos en carpetas, debido a que creo que se ve mejor cuando empiezas a tener una cantidad considerable de ellos.

  Támbien, he creado una carpeta para definir el tipo personaje que luego será usado en los componentes CharacterCard y CharacterLsit.

  La lógica principal está en characterCard y CharacterList. CharacterCard, es un componente que puede recibir como parámetro un id o un objeto tipo CharacterType. En el caso de que se le pase un id, busca directamente en la api los datos correspondientes del presonaje con ese id para su representación. Está función realmente no se usa en este programa, puesto que la api no te devolvía el id de un personaje al realizar la petición de sus datos y además, no buscamos buscar personajes por su id, pero lo he dejado ya que empecé basandome en un ejemplo de clase que lo hacía de esta manera, y pienso que en un caso de uso real estaría bien tener esta opción para el escalado del proyecto.

  Por otro lado, CharacterList realiza una llamada a la api mediante una función asíncrona fetchCharacters, la cual se encarga de añadir a la señal de estado characters (que es un array de tipo CHaracterType) la lista de personajes de una página específicada por otra señal que se le pasa como parámetro. Tambíen se controla en esta función el estado de carga y error.

  Tras esto, mediante un mapeo de este array de personajes, se transforma cada personaje en un componente tipo CharacterType pasándoselo como parámetro.

  Por último, el componente app solo llama a al componente chracterList sin pasarle ningún parámetro.

