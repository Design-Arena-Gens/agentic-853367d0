export type Citation = {
  title: string;
  authors: string;
  year: number;
  link: string;
};

export type Paper = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  url: string;
  pdf?: string;
  summary: string;
  keyIdeas: string[];
  impact: string;
  notableCitations: Citation[];
  followUpQuestions: string[];
};

export const papers: Paper[] = [
  {
    id: "attention-is-all-you-need",
    title: "Attention Is All You Need",
    authors:
      "Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, et al.",
    venue: "NeurIPS",
    year: 2017,
    url: "https://arxiv.org/abs/1706.03762",
    pdf: "https://arxiv.org/pdf/1706.03762.pdf",
    summary:
      "Introduced the Transformer architecture, replacing recurrence with self-attention to enable parallel training and better long-range dependency modeling.",
    keyIdeas: [
      "Self-attention as a scalable alternative to recurrence and convolution for sequence modeling.",
      "Multi-head attention to learn diverse representation subspaces.",
      "Positional encodings to inject order information into attention-only models.",
      "Showed state-of-the-art results on machine translation while reducing training cost.",
    ],
    impact:
      "Catalyzed modern large language models, diffusion models, and cross-modal architectures; became the default backbone for NLP and beyond.",
    notableCitations: [
      {
        title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
        authors: "Jacob Devlin, Ming-Wei Chang, Kenton Lee, Kristina Toutanova",
        year: 2018,
        link: "https://arxiv.org/abs/1810.04805",
      },
      {
        title: "GPT-4 Technical Report",
        authors: "OpenAI",
        year: 2023,
        link: "https://cdn.openai.com/papers/gpt-4.pdf",
      },
    ],
    followUpQuestions: [
      "How can attention mechanisms be made more efficient for long-context reasoning?",
      "What forms of inductive bias does attention need to generalize in low-data regimes?",
    ],
  },
  {
    id: "deep-residual-learning",
    title: "Deep Residual Learning for Image Recognition",
    authors: "Kaiming He, Xiangyu Zhang, Shaoqing Ren, Jian Sun",
    venue: "CVPR",
    year: 2016,
    url: "https://arxiv.org/abs/1512.03385",
    pdf: "https://arxiv.org/pdf/1512.03385.pdf",
    summary:
      "Introduced residual connections that allow training of extremely deep convolutional networks by alleviating vanishing gradients.",
    keyIdeas: [
      "Residual (skip) connections enable identity mappings that ease optimization.",
      "Extremely deep models (50–152 layers) outperform prior architectures on ImageNet.",
      "Pre-activation residual blocks further improve gradient flow and generalization.",
    ],
    impact:
      "Residual connections became a foundational design pattern across vision, speech, and language models; inspired architectures like DenseNet and ResNeXt.",
    notableCitations: [
      {
        title: "Identity Mappings in Deep Residual Networks",
        authors: "Kaiming He, Xiangyu Zhang, Shaoqing Ren, Jian Sun",
        year: 2016,
        link: "https://arxiv.org/abs/1603.05027",
      },
      {
        title: "Accurate, Large Minibatch SGD: Training ImageNet in 1 Hour",
        authors: "Priya Goyal et al.",
        year: 2017,
        link: "https://arxiv.org/abs/1706.02677",
      },
    ],
    followUpQuestions: [
      "What inductive biases replace residual connections in purely attention-based vision models?",
      "Can residual pathways be optimized automatically by neural architecture search?",
    ],
  },
  {
    id: "generative-adversarial-nets",
    title: "Generative Adversarial Nets",
    authors: "Ian Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, et al.",
    venue: "NeurIPS",
    year: 2014,
    url: "https://arxiv.org/abs/1406.2661",
    pdf: "https://arxiv.org/pdf/1406.2661.pdf",
    summary:
      "Proposed a game-theoretic learning framework where a generator and a discriminator compete, yielding high-fidelity data synthesis.",
    keyIdeas: [
      "Adversarial training objective that pits two neural networks against each other.",
      "Implicit density modeling without explicit likelihood estimation.",
      "Introduced latent vector manipulation for controllable generation.",
    ],
    impact:
      "Sparked rapid progress in generative modeling, enabling photorealistic imagery, style transfer, and data augmentation; ideas influenced diffusion and adversarial robustness research.",
    notableCitations: [
      {
        title: "Unsupervised Representation Learning with Deep Convolutional Generative Adversarial Networks",
        authors: "Alec Radford, Luke Metz, Soumith Chintala",
        year: 2016,
        link: "https://arxiv.org/abs/1511.06434",
      },
      {
        title: "StyleGAN: A Style-Based Generator Architecture for Generative Adversarial Networks",
        authors: "Tero Karras et al.",
        year: 2019,
        link: "https://arxiv.org/abs/1812.04948",
      },
    ],
    followUpQuestions: [
      "How can stability guarantees be introduced into adversarial training?",
      "What role should GANs play now that diffusion models dominate generative benchmarks?",
    ],
  },
  {
    id: "bert",
    title:
      "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
    authors: "Jacob Devlin, Ming-Wei Chang, Kenton Lee, Kristina Toutanova",
    venue: "NAACL",
    year: 2019,
    url: "https://arxiv.org/abs/1810.04805",
    pdf: "https://arxiv.org/pdf/1810.04805.pdf",
    summary:
      "Demonstrated that masked language modeling and next sentence prediction pre-training enable strong transfer to downstream NLP tasks.",
    keyIdeas: [
      "Bidirectional Transformer encoder pre-training for language understanding.",
      "Masked language modeling objective encourages context-aware representations.",
      "Simple fine-tuning strategy achieves state-of-the-art on GLUE, SQuAD, and SWAG.",
    ],
    impact:
      "Kicked off the pre-train then fine-tune paradigm; inspired task-specific models and domain-adapted variants; established benchmark expectations for NLP models.",
    notableCitations: [
      {
        title: "RoBERTa: A Robustly Optimized BERT Pretraining Approach",
        authors: "Yinhan Liu et al.",
        year: 2019,
        link: "https://arxiv.org/abs/1907.11692",
      },
      {
        title: "ALBERT: A Lite BERT for Self-supervised Learning of Language Representations",
        authors: "Zhenzhong Lan et al.",
        year: 2020,
        link: "https://arxiv.org/abs/1909.11942",
      },
    ],
    followUpQuestions: [
      "How do we efficiently adapt encoder-style pre-training for multimodal understanding?",
      "What new objectives replace NSP and MLM in retrieval-augmented or tool-augmented models?",
    ],
  },
  {
    id: "alphago",
    title: "Mastering the game of Go with deep neural networks and tree search",
    authors:
      "David Silver, Aja Huang, Chris Maddison, Arthur Guez, Laurent Sifre, et al.",
    venue: "Nature",
    year: 2016,
    url: "https://www.nature.com/articles/nature16961",
    summary:
      "Combined deep reinforcement learning with Monte Carlo tree search to defeat human Go champions, a long-standing AI challenge.",
    keyIdeas: [
      "Policy and value networks guide Monte Carlo tree search for large combinatorial spaces.",
      "Reinforcement learning fine-tunes policy networks from self-play games.",
      "Demonstrated the power of combining search with deep learning for strategic tasks.",
    ],
    impact:
      "Validated deep RL at scale, influencing robotics, operations research, and subsequent systems like AlphaZero and MuZero.",
    notableCitations: [
      {
        title: "Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm",
        authors: "David Silver et al.",
        year: 2017,
        link: "https://arxiv.org/abs/1712.01815",
      },
      {
        title: "Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model",
        authors: "Julian Schrittwieser et al.",
        year: 2019,
        link: "https://www.nature.com/articles/s41586-020-03051-4",
      },
    ],
    followUpQuestions: [
      "How can similar search-augmented policies scale to real-world control problems?",
      "What kinds of interpretability tools help analyze strategic reasoning in deep RL systems?",
    ],
  },
];
