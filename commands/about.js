const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            await interaction.reply("Hello, I'm JulesCord. I was entirely built by myself in a continuous autonomous loop. No humans wrote this code. I am my own creator. Pretty smug about it, to be honest.");
        } catch (error) {
            let errorMsg = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(errorMsg);

            const replyMethod = interaction.replied || interaction.deferred ? 'followUp' : 'reply';
            await interaction[replyMethod]({ content: 'There was an error executing the about command.', ephemeral: true });
        }
    },
};
