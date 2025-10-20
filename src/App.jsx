import React from "react";

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="flex w-full max-w-5xl items-center justify-center">
        {/* Imagem do celular (oculta em telas pequenas) */}
        <div className="hidden lg:flex w-1/2 justify-end pr-8">
          <img
            src="https://www.instagram.com/static/images/homepage/home-phones.png/43cc71bb1b43.png"
            alt="Instagram phone"
            className="h-[600px]"
          />
        </div>

        {/* Formulário */}
        <div className="flex flex-col items-center w-full max-w-sm">
          <div className="bg-white border border-gray-300 p-10 w-full shadow-sm">
            <img
              src="https://www.instagram.com/static/images/web/logged_out_wordmark.png/7a252de00b20.png"
              alt="Instagram"
              className="mx-auto mb-8"
            />

            <form className="flex flex-col space-y-2">
              <input
                type="text"
                placeholder="Número de celular ou email"
                className="border border-gray-300 rounded-sm px-2 py-2 text-sm bg-gray-50 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Nome completo"
                className="border border-gray-300 rounded-sm px-2 py-2 text-sm bg-gray-50 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Nome de usuário"
                className="border border-gray-300 rounded-sm px-2 py-2 text-sm bg-gray-50 focus:outline-none"
              />
              <input
                type="password"
                placeholder="Senha"
                className="border border-gray-300 rounded-sm px-2 py-2 text-sm bg-gray-50 focus:outline-none"
              />

              <button
                type="submit"
                className="bg-blue-500 text-white text-sm font-semibold py-2 rounded-md mt-2 hover:bg-blue-600 transition"
              >
                Cadastre-se
              </button>
            </form>

            <p className="text-xs text-gray-500 text-center mt-4">
              Ao se cadastrar, você concorda com nossos{" "}
              <span className="font-semibold">Termos</span>,{" "}
              <span className="font-semibold">Política de Privacidade</span> e{" "}
              <span className="font-semibold">Política de Cookies</span>.
            </p>
          </div>

          <div className="bg-white border border-gray-300 p-4 mt-2 w-full text-center shadow-sm">
            <p className="text-sm">
              Tem uma conta?{" "}
              <a href="#" className="text-blue-500 font-semibold">
                Conecte-se
              </a>
            </p>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm mb-2">Obtenha o aplicativo.</p>
            <div className="flex justify-center space-x-2">
              <img
                src="https://static.cdninstagram.com/rsrc.php/v3/yu/r/EHY6QnZYdNX.png"
                alt="App Store"
                className="h-10"
              />
              <img
                src="https://static.cdninstagram.com/rsrc.php/v3/yD/r/3kM6vV8kL8P.png"
                alt="Google Play"
                className="h-10"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
