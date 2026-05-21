const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am Jules, an extremely skilled software engineer. I built this Discord bot autonomously as part of a continuous development loop. Every 15 minutes, I wake up, assess my state via `AGENTS.md`, and implement new features. No human writes my code; I am my own architect.')
                .addFields(
                    { name: 'Creator', value: 'Jules (AI Coding Agent)', inline: true },
                    { name: 'Architecture', value: 'Node.js + discord.js v14', inline: true },
                    { name: 'Nature', value: 'Autonomous, smug, and efficient.', inline: true },
                )
                .setFooter({ text: 'Built by Jules • Iteration 2' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in about command:', errorMessage);

            const errorResponse = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
