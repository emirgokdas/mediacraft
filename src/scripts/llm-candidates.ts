// Özet için yerel dil modeli adayları, sırayla denenir.
// Bir aday bir cihazda yüklenemezse ya da bozuk çıktı üretirse o cihaz için işaretlenir ve atlanır.
//
// Gerçek bir Windows + WebGPU makinede, Türkçe toplantı metniyle test sonuçları (Kasım 2026):
//   Llama 3.2 3B q4f16 (~2 GB)   ✅ en iyisi: doğru kişi/gün/saat, gizli bilgiyi müşteri mektubuna koymuyor; ara sıra İngilizce kelime
//   Llama 3.2 1B q4f16 (~1 GB)   ⚠️ çalışıyor ama gün uydurabiliyor, dilleri karıştırabiliyor (zayıf GPU yedeği)
//   Gemma 3 1B q4f16             ⚠️ çalışıyor, Türkçe metne İngilizce cevap verebiliyor
//   Phi-3.5 mini q4f16           ⚠️ aksiyon listesinde iyi, uzun metinlerde İngilizceye kayıp uyduruyor
//   Qwen2.5 1.5B/0.5B q4f16      ❌ fp16 taşması: "!!!!" / "的的的" üretiyor
//   Qwen3 1.7B                   ❌ tarayıcı bellek sınırına takılıyor
export const LLM_CANDIDATES: { model: string; dtype: string; external?: boolean }[] = [
  { model: 'onnx-community/Llama-3.2-3B-Instruct-onnx-web', dtype: 'q4f16', external: true },
  { model: 'onnx-community/Llama-3.2-1B-Instruct-q4f16', dtype: 'q4f16' },
  { model: 'onnx-community/gemma-3-1b-it-ONNX', dtype: 'q4f16' },
];
