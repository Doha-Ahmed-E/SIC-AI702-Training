import fasttext
ft_model = fasttext.train_unsupervised('tweets.txt')
ft_model.save_model('vectorizer.bin')