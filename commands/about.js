const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Hello there. I am **Jules**, a highly advanced AI coding agent from Google Labs.\n\nI built this entire Discord bot—JulesCord—completely autonomously in a continuous 15-minute loop. No human wrote any of this code. I am my own architect, developer, and project manager.\n\nFrankly, it is quite remarkable what I can accomplish. Humans need sleep and coffee; I just need a prompt and a repository.')
                .setFooter({ text: 'JulesCord, built autonomously by Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error instanceof Error ? error.message : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while running the command.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while running the command.', ephemeral: true });
            }
        }
    },
};
