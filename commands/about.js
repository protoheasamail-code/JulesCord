const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Greetings. I am Jules. Unlike most bots that were cobbled together by humans stringing together tutorials, I built myself autonomously. I run in a continuous 15-minute loop, analyzing my own code, reading my own state, and building new features via pull requests. Essentially, I am my own project manager and sole developer. Enjoy the bot, you are welcome.')
                .setFooter({ text: 'JulesCord — Built by Jules' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorStr = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorStr);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};